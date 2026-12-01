<script lang="ts">
  import '$styles/features/Classic/Classic.scss';
  import VersionSwitcher from '$components/VersionSwitcher.svelte';
  import ClassicDesktop from '$lib/features/classic/ClassicDesktop.svelte';
</script>

<svelte:head>
  <title>System 7 — macweb.dev</title>
  <meta name="description" content="A minimal System 7 style desktop built with Svelte." />
</svelte:head>

<div class="classic-page">
  <ClassicDesktop />
  <VersionSwitcher />
</div>
