<template>
  <aside class="sidebar" :class="{ collapsed: isCollapsed }">
    <!-- Brand row: mark always visible; text hidden in collapsed mode -->
    <div class="sidebar-brand">
      <div class="brand-mark">{{ brandInitial }}</div>
      <div class="brand-text">
        <div class="brand-title">{{ t('nav.companyName') }}</div>
        <div class="brand-sub">{{ t('nav.subtitle') }}</div>
      </div>

      <!-- Toggle button lives in the brand row on the right edge -->
      <button
        class="sidebar-toggle"
        @click="toggle"
        :aria-label="isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"
      >
        <!--
          Chevron SVG: rotates 180deg when collapsed so it always points
          in the direction that describes the action (left = collapse, right = expand).
        -->
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          width="16"
          height="16"
          class="toggle-icon"
          :class="{ 'is-collapsed': isCollapsed }"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
    </div>

    <nav class="sidebar-nav">
      <!--
        Each nav-item carries a data-label attribute used by the CSS tooltip
        (::after pseudo-element) when the sidebar is in icons-only mode.
        This avoids a JS tooltip implementation while keeping markup clean.
      -->
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :class="{ active: $route.path === item.to }"
        :data-label="item.fallback"
      >
        <span class="nav-icon" v-html="icons[item.icon]" aria-hidden="true" />
        <!-- Use fallback string when a translation key is missing (e.g. nav.reports) -->
        <span class="nav-label">{{ t(item.labelKey) !== item.labelKey ? t(item.labelKey) : item.fallback }}</span>
      </router-link>
    </nav>
  </aside>
</template>

<script>
import { useI18n } from '../composables/useI18n'
import { useSidebar } from '../composables/useSidebar'

// Inline 24x24 SVGs u2014 1.5px stroke, currentColor fill.
const icons = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M3 12l9-9 9 9"/><path d="M5 10v10h14V10"/></svg>',
  package: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  shoppingCart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>',
  dollarSign: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  trendingUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
  fileText: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>'
}

export default {
  name: 'Sidebar',
  setup() {
    const { t } = useI18n()
    const { isCollapsed, toggle } = useSidebar()
    const navItems = [
      { to: '/',          icon: 'home',         labelKey: 'nav.overview',       fallback: 'Overview' },
      { to: '/inventory', icon: 'package',      labelKey: 'nav.inventory',      fallback: 'Inventory' },
      { to: '/orders',    icon: 'shoppingCart', labelKey: 'nav.orders',         fallback: 'Orders' },
      { to: '/spending',  icon: 'dollarSign',   labelKey: 'nav.finance',        fallback: 'Finance' },
      { to: '/demand',    icon: 'trendingUp',   labelKey: 'nav.demandForecast', fallback: 'Demand' },
      // nav.reports key does not exist in any locale file; use hardcoded fallback
      { to: '/reports',   icon: 'fileText',     labelKey: 'nav.reports',        fallback: 'Reports' }
    ]
    const brandInitial = 'F'
    return { t, icons, navItems, brandInitial, isCollapsed, toggle }
  }
}
</script>

<style scoped>
/* ============================================================
   Sidebar shell
   ============================================================ */
.sidebar {
  position: sticky;
  top: 0;
  align-self: start;
  height: 100vh;
  width: var(--sidebar-w-expanded);
  background: var(--surface-0);
  border-right: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  padding: var(--space-6) var(--space-3);
  gap: var(--space-6);
  /* Width transition matches the App grid-template-columns transition */
  transition: width 150ms ease;
  overflow: hidden;
}

.sidebar.collapsed {
  width: var(--sidebar-w-collapsed);
}

/* ============================================================
   Brand row
   ============================================================ */
.sidebar-brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 0 var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--border-subtle);
  /* Prevent wrapping when collapsing */
  flex-wrap: nowrap;
  min-width: 0;
}

.brand-mark {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--accent), var(--accent-hover));
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: var(--fw-bold);
  font-size: var(--fs-md);
  letter-spacing: -0.01em;
  flex-shrink: 0;
}

.brand-text {
  flex: 1;
  min-width: 0;
  /* Fade out instead of a hard clip for a polished feel */
  transition: opacity 120ms ease, max-width 150ms ease;
  overflow: hidden;
}

.sidebar.collapsed .brand-text {
  /* Keep in DOM so layout doesn't jump; just make it invisible and zero-width */
  opacity: 0;
  max-width: 0;
  pointer-events: none;
}

.brand-title {
  font-size: var(--fs-md);
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.brand-sub {
  font-size: var(--fs-xs);
  color: var(--text-muted);
  white-space: nowrap;
}

/* ============================================================
   Toggle button
   ============================================================ */
.sidebar-toggle {
  margin-left: auto;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

.sidebar-toggle:hover {
  background: var(--surface-2);
  color: var(--text-primary);
}

.toggle-icon {
  /* Chevron points left (collapse) by default; flip when sidebar IS collapsed */
  transition: transform 150ms ease;
}

.toggle-icon.is-collapsed {
  transform: rotate(180deg);
}

/* In collapsed mode the toggle overlaps the brand area; keep it reachable
   and centre it under the brand mark */
.sidebar.collapsed .sidebar-toggle {
  position: absolute;
  /* top aligns with the middle of the brand mark (space-6 top-padding + 16px = centre of 32px mark) */
  top: calc(var(--space-6) + 8px);
  /* Right edge of the collapsed sidebar minus a small inset */
  right: var(--space-2);
}

/* ============================================================
   Nav items
   ============================================================ */
.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  color: var(--text-secondary);
  font-size: var(--fs-base);
  font-weight: var(--fw-medium);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: background-color 120ms ease, color 120ms ease;
  /* Prevent icon from getting clipped during the resize animation */
  white-space: nowrap;
}

.nav-item:hover {
  background: var(--surface-2);
  color: var(--text-primary);
}

.nav-item.active {
  background: var(--accent-soft);
  color: var(--accent-hover);
}

/* Active indicator rail on the left edge */
.nav-item.active::before {
  content: '';
  position: absolute;
  left: -3px;
  top: 6px;
  bottom: 6px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--accent);
}

.nav-icon {
  display: inline-flex;
  align-items: center;
  color: currentColor;
  flex-shrink: 0;
}

.nav-label {
  white-space: nowrap;
  transition: opacity 120ms ease;
}

/* ============================================================
   Collapsed-mode overrides
   ============================================================ */
.sidebar.collapsed .nav-label {
  opacity: 0;
  pointer-events: none;
  /* Keep in DOM (not display:none) so the transition out is visible */
  position: absolute;
  left: -9999px;
}

/* Centre the icon now that the label is gone */
.sidebar.collapsed .nav-item {
  justify-content: center;
  padding: var(--space-2);
  gap: 0;
}

/* ============================================================
   Tooltip on collapsed nav items
   ============================================================
   Pure CSS tooltip via ::after + data-label attribute.
   Only shown when the sidebar is collapsed (the .collapsed class
   is on the <aside>, not the individual item, so we rely on the
   .sidebar.collapsed context selector).
   z-index 100 ensures it renders above the main content area.
   ============================================================ */
.sidebar.collapsed .nav-item::after {
  content: attr(data-label);
  position: absolute;
  left: calc(100% + var(--space-2));
  top: 50%;
  transform: translateY(-50%);
  background: var(--text-primary);
  color: #fff;
  font-size: var(--fs-xs);
  font-weight: var(--fw-medium);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-sm);
  pointer-events: none;
  /* Hidden by default; revealed on hover below */
  opacity: 0;
  transition: opacity 100ms ease;
  white-space: nowrap;
  z-index: 100;
}

.sidebar.collapsed .nav-item:hover::after {
  opacity: 1;
}
</style>
