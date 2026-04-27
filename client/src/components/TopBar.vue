<template>
  <header class="top-bar">
    <div class="top-bar-spacer" />
    <LanguageSwitcher />
    <ProfileMenu
      @show-profile-details="$emit('show-profile-details')"
      @show-tasks="$emit('show-tasks')"
    />
  </header>
</template>

<script>
import LanguageSwitcher from './LanguageSwitcher.vue'
import ProfileMenu from './ProfileMenu.vue'

export default {
  name: 'TopBar',
  components: { LanguageSwitcher, ProfileMenu },
  emits: ['show-profile-details', 'show-tasks']
}
</script>

<style scoped>
.top-bar {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  height: var(--topbar-h);
  padding: 0 var(--space-8);
  background: var(--surface-0);
  border-bottom: 1px solid var(--border-subtle);
}

.top-bar-spacer {
  flex: 1;
}
</style>
