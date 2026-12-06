<script lang="ts">
  import '$styles/features/classic/classic.scss';
  import ClassicDesktop from '$lib/features/classic/ClassicDesktop.svelte';
  import VersionSwitcher from '$lib/components/chrome/VersionSwitcher.svelte';
</script>

<svelte:head>
  <title>macweb.dev · System 7</title>
  <meta name="description" content="A minimal System 7 style desktop built with Svelte." />
</svelte:head>

<div class="classic-page">
  <ClassicDesktop />
  <VersionSwitcher />
</div>
