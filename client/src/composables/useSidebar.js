import { ref } from 'vue'

const STORAGE_KEY = 'sidebar-collapsed'

// Module-level singleton — same pattern as useFilters.js so every component
// that imports useSidebar() reads and writes the same ref.
const isCollapsed = ref(false)

// ---------------------------------------------------------------------------
// localStorage helpers
// ---------------------------------------------------------------------------
function loadPersistedPreference() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored !== null) {
      isCollapsed.value = stored === 'true'
    }
  } catch {
    // localStorage may be unavailable (e.g. private-browsing restrictions)
  }
}

function persistPreference(value) {
  try {
    localStorage.setItem(STORAGE_KEY, String(value))
  } catch {
    // silently ignore
  }
}

// ---------------------------------------------------------------------------
// Manual toggle — always honours and persists the user's intent.
// ---------------------------------------------------------------------------
function toggle() {
  isCollapsed.value = !isCollapsed.value
  persistPreference(isCollapsed.value)
  // When the user explicitly acts while on a small screen, record their
  // preference so we can restore it once the viewport widens again.
  if (smallScreenMQ && smallScreenMQ.matches) {
    manualPreferenceWhileSmall = isCollapsed.value
  }
}

// ---------------------------------------------------------------------------
// Responsive: collapse on <1024 px, restore manual preference on ≥1024 px.
// We keep a single matchMedia listener at module scope so multiple component
// mounts don't stack up additional listeners.
// ---------------------------------------------------------------------------
let smallScreenMQ = null
let mqListenerAttached = false
// Tracks what the user explicitly chose while already in small-screen mode,
// so we can restore it when they widen the viewport instead of always jumping
// back to expanded.
let manualPreferenceWhileSmall = null

function initResponsive() {
  if (mqListenerAttached || typeof window === 'undefined') return
  mqListenerAttached = true

  smallScreenMQ = window.matchMedia('(max-width: 1023.98px)')

  const handleChange = (e) => {
    if (e.matches) {
      // Entering small-screen: force collapse but don't overwrite the
      // persisted preference (manualPreferenceWhileSmall stays null until
      // the user explicitly toggles).
      isCollapsed.value = true
    } else {
      // Leaving small-screen: restore whatever the user last chose.
      // manualPreferenceWhileSmall is only set when they acted while small;
      // otherwise fall back to the persisted localStorage preference.
      if (manualPreferenceWhileSmall !== null) {
        isCollapsed.value = manualPreferenceWhileSmall
        manualPreferenceWhileSmall = null
      } else {
        // Re-read persisted preference; if none, default to expanded.
        try {
          const stored = localStorage.getItem(STORAGE_KEY)
          isCollapsed.value = stored === 'true'
        } catch {
          isCollapsed.value = false
        }
      }
    }
  }

  smallScreenMQ.addEventListener('change', handleChange)

  // Apply immediately on first load if already on a small screen.
  if (smallScreenMQ.matches) {
    isCollapsed.value = true
  }
}

// ---------------------------------------------------------------------------
// Initialise once at module load time so the preference is applied before the
// first render (avoids a flash of the expanded sidebar on small screens).
// ---------------------------------------------------------------------------
loadPersistedPreference()
initResponsive()

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------
export function useSidebar() {
  return {
    isCollapsed,
    toggle
  }
}
