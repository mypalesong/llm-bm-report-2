<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'

const widths = [800, 900, 1000, 1100, 1200, 1400, 1600]
const currentWidth = ref(1000)
const isOpen = ref(false)

function applyWidth(w: number) {
  // Set CSS variable
  document.documentElement.style.setProperty('--doc-content-max-width', w + 'px')

  // Direct DOM override — VitePress scoped styles can't be beaten by CSS alone
  nextTick(() => {
    const asideW = 256
    const gap = 32
    const contentPad = 64 // .content padding-left + padding-right

    // .vp-doc — the actual text area
    document.querySelectorAll('.vp-doc').forEach(el => {
      ;(el as HTMLElement).style.maxWidth = w + 'px'
    })
    // .content-container
    document.querySelectorAll('.content-container').forEach(el => {
      ;(el as HTMLElement).style.maxWidth = w + 'px'
    })

    // Find the correct .content (child of VPDoc > .container)
    const vpDoc = document.querySelector('.VPDoc')
    if (!vpDoc) return
    const container = vpDoc.querySelector(':scope > .container') as HTMLElement
    if (!container) return
    const contentEl = Array.from(container.children).find(c => c.classList.contains('content')) as HTMLElement
    const asideEl = Array.from(container.children).find(c => c.classList.contains('aside')) as HTMLElement

    const totalNeeded = w + contentPad + gap + asideW

    // .container — must be wide enough for content + aside
    container.style.maxWidth = totalNeeded + 'px'

    if (contentEl) {
      contentEl.style.maxWidth = (w + contentPad) + 'px'
      contentEl.style.flexGrow = '1'
      contentEl.style.minWidth = '0'
    }
    if (asideEl) {
      asideEl.style.flexShrink = '0'
      asideEl.style.width = asideW + 'px'
    }

    // VPDoc padding
    ;(vpDoc as HTMLElement).style.paddingRight = '16px'

    // VPContent: reduce padding-left (sidebar) if content needs more room
    const vpContent = document.querySelector('.VPContent.has-sidebar') as HTMLElement
    if (vpContent) {
      const vpW = vpContent.getBoundingClientRect().width
      const sidebarW = 272 // left sidebar menu width
      const neededFromVPContent = totalNeeded + 48 + sidebarW // 48 for VPDoc padding
      if (neededFromVPContent > vpW) {
        // Shrink sidebar padding to minimum
        const newPadLeft = Math.max(sidebarW, vpW - totalNeeded - 48)
        vpContent.style.paddingLeft = newPadLeft + 'px'
      }
    }
  })
}

function setWidth(w: number) {
  currentWidth.value = w
  applyWidth(w)
  try { localStorage.setItem('doc-width', String(w)) } catch {}
  isOpen.value = false
}

function toggle() {
  isOpen.value = !isOpen.value
}

function closeOnOutside(e: MouseEvent) {
  if (!(e.target as HTMLElement).closest('.width-ctrl')) {
    isOpen.value = false
  }
}

// Apply on mount and on route change
onMounted(() => {
  try {
    const saved = localStorage.getItem('doc-width')
    if (saved && !isNaN(Number(saved))) {
      currentWidth.value = Number(saved)
    }
  } catch {}

  // Apply immediately and after a short delay (for route transitions)
  applyWidth(currentWidth.value)
  setTimeout(() => applyWidth(currentWidth.value), 500)

  document.addEventListener('click', closeOnOutside)

  // Re-apply on route changes (VitePress re-renders content)
  const observer = new MutationObserver(() => {
    applyWidth(currentWidth.value)
  })
  const app = document.getElementById('app')
  if (app) {
    observer.observe(app, { childList: true, subtree: true })
    // Debounce: disconnect after stabilization
    let timer: any
    const debouncedObserver = new MutationObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(() => applyWidth(currentWidth.value), 100)
    })
    debouncedObserver.observe(app, { childList: true, subtree: true })
    observer.disconnect()
  }
})
</script>

<template>
  <div class="width-ctrl">
    <button class="wc-btn" @click.stop="toggle" title="Content Width">
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <path d="M2 8H14M2 8L4.5 5.5M2 8L4.5 10.5M14 8L11.5 5.5M14 8L11.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>{{ currentWidth }}</span>
    </button>
    <div v-if="isOpen" class="wc-menu" @click.stop>
      <button
        v-for="w in widths"
        :key="w"
        :class="{ active: currentWidth === w }"
        @click="setWidth(w)"
      >
        {{ w }}px
        <small v-if="w === 1000">default</small>
      </button>
    </div>
  </div>
</template>

<style scoped>
.width-ctrl {
  position: relative;
  margin-left: 12px;
  margin-right: 4px;
}

.wc-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;
}

.wc-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.wc-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  padding: 4px;
  z-index: 200;
  min-width: 130px;
}

.dark .wc-menu {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
  background: #222;
  border-color: #333;
}

.wc-menu button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 6px 12px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
  cursor: pointer;
  transition: all 0.1s;
}

.wc-menu button:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.wc-menu button.active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.wc-menu small {
  font-size: 10px;
  color: var(--vp-c-text-3);
  font-weight: 400;
}
</style>
