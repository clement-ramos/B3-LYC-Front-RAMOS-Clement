<template>
  <NuxtLink
    v-if="props.to"
    :to="props.to"
    :class="buttonClasses"
    v-bind="ariaAttrs"
    :aria-disabled="props.disabled ? 'true' : undefined"
    @click="handleClick"
  >
    <slot />
  </NuxtLink>

  <button
    v-else
    :class="buttonClasses"
    :disabled="props.disabled"
    :type="props.type"
    v-bind="ariaAttrs"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  to: { type: [String, Object], default: null },
  variant: { type: String as () => 'primary' | 'secondary' | 'ghost', default: 'primary' },
  size: { type: String as () => 'sm' | 'md' | 'lg', default: 'md' },
  disabled: { type: Boolean, default: false },
  type: { type: String as () => 'button' | 'submit' | 'reset', default: 'button' },
  fullWidth: { type: Boolean, default: false },
  ariaLabel: { type: String, default: '' }
})

const emit = defineEmits(['click'])

const buttonClasses = computed(() => {
  const base = 'arty-button'
  return [
    base,
    `${base}--${props.variant}`,
    `${base}--${props.size}`,
    props.fullWidth ? `${base}--full` : '',
    props.disabled ? `${base}--disabled` : ''
  ].filter(Boolean).join(' ')
})

const ariaAttrs = computed(() => (props.ariaLabel ? { 'aria-label': props.ariaLabel } : {}))

function handleClick(e: Event) {
  if (props.disabled) {
    e.preventDefault()
    e.stopPropagation()
    return
  }
  emit('click', e)
}
</script>

<style scoped>
.arty-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-radius: 6px;
  padding: 0.5rem 1rem;
  font-weight: 600;
  border: 1px solid currentColor;
  cursor: pointer;
  transition: background-color .18s ease, color .18s ease, border-color .18s ease, box-shadow .18s ease, transform .12s ease, opacity .12s ease;
  box-shadow: 0 1px 2px rgba(10,9,12,0.06);
}
.arty-button--primary {
  background: var(--color-main-500);
  color: #fff;
  border-color: rgba(255,255,255,0.18);
}
.arty-button--primary:hover { filter: brightness(0.92); box-shadow: 0 6px 18px rgba(234,84,45,0.16); transform: translateY(-1px); }
.arty-button--secondary {
  background: var(--color-secondary-100);
  color: var(--color-black-900);
  border-color: rgba(10,9,12,0.08);
}
.arty-button--secondary:hover { filter: brightness(0.98); box-shadow: 0 6px 18px rgba(15,36,68,0.06); transform: translateY(-1px); }
.arty-button--ghost {
  background: transparent;
  color: var(--color-main-500);
  border-color: currentColor;
}
.arty-button--ghost:hover { background: #EA542D14; color: var(--color-main-500); box-shadow: 0 4px 12px rgba(10,9,12,0.06); transform: translateY(-1px); }
.arty-button--sm { padding: 0.25rem 0.5rem; font-size: 0.875rem; }
.arty-button--md { padding: 0.5rem 1rem; font-size: 1rem; }
.arty-button--lg { padding: 0.75rem 1.25rem; font-size: 1.125rem; }
.arty-button--full { width: 100%; }
.arty-button--disabled, .arty-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;
}

.arty-button:focus-visible {
  outline: 3px solid rgba(234,84,45,0.14);
  outline-offset: 2px;
}
</style>
