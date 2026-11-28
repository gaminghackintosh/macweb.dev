import { spawn } from 'node:child_process';

const children = [];
let stopping = false;

function run(label, args, cwd) {
  const child = spawn('npm', args, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });

  child.on('exit', (code) => {
    if (!stopping && code !== 0) stop(code ?? 1);
  });

  children.push(child);
  return child;
}

function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (!child.killed) child.kill('SIGTERM');
  }
  process.exitCode = code;
  setTimeout(() => process.exit(code), 1500).unref();
}

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));

run('svelte', ['run', 'dev'], process.cwd());
run('react', ['run', 'dev:react'], process.cwd());

console.log('\nОткройте один адрес: http://localhost:5173/');
console.log('  React  → http://localhost:5173/macweb.dev/react/');
console.log('  Svelte → http://localhost:5173/macweb.dev/svelte/\n');
