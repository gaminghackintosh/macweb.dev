<script lang="ts">
  import '$styles/features/classic/Classic.scss';
  import ClassicDesktop from '$features/classic/ClassicDesktop.svelte';
  import VersionSwitcher from '$components/VersionSwitcher.svelte';
</script>

<svelte:head>
  <title>System 7 — macweb.dev</title>
  <meta name="description" content="A minimal System 7 style desktop built with Svelte." />
</svelte:head>

<div class="classic-page">
  <ClassicDesktop />
  <VersionSwitcher />
</div>
