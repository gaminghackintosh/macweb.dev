<script lang="ts">
  import SettingsPanel from './SettingsPanel.svelte';
  import SettingsGroup from './SettingsGroup.svelte';
  import SettingsRow from './SettingsRow.svelte';

  interface PlaceholderRow {
    label: string;
    description?: string;
    value?: string;
    chevron?: boolean;
  }

  interface PlaceholderGroup {
    label?: string;
    rows: PlaceholderRow[];
    footer?: string;
  }

  interface Props {
    title: string;
    description?: string;
    icon?: string;
    groups: PlaceholderGroup[];
  }

  let { title, description, icon, groups }: Props = $props();
</script>

<SettingsPanel {title} {description} {icon}>
  {#each groups as group, groupIndex (group.label ?? groupIndex)}
    <SettingsGroup label={group.label} class="ms-group" footer={group.footer}>
      {#each group.rows as row, rowIndex (row.label)}
        <SettingsRow
          label={row.label}
          description={row.description}
          value={row.value}
          chevron={row.chevron ?? true}
          onClick={() => {}}
        />
        {#if rowIndex < group.rows.length - 1}
          <div class="sg-divider"></div>
        {/if}
      {/each}
    </SettingsGroup>
  {/each}
</SettingsPanel>
