<template>
  <div v-if="authStore.isAuthenticated" ref="menuRoot">
    <BaseMenu :items="HELP_MENU_ITEMS" align="right" @select="openHelp">
      <template #trigger>
        <BaseIcon name="question-mark-circle" size="sm" />
        <span>{{ HELP_MENU_LABEL }}</span>
      </template>
    </BaseMenu>
    <HelpModal v-if="activeKind" :key="activeKind" :kind="activeKind" @close="closeHelp" />
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import BaseIcon from '~/components/ui/BaseIcon.vue'
import BaseMenu from '~/components/ui/BaseMenu.vue'
import HelpModal from '~/components/help/HelpModal.vue'
import { HELP_MENU_ITEMS, HELP_MENU_LABEL } from '~/constants/page.constants'
import type { BaseMenuItem, HelpKind } from '~/constants/ui.constants'
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()
const activeKind = ref<HelpKind | null>(null)
const menuRoot = ref<HTMLElement | null>(null)

watch(() => authStore.isAuthenticated, (isAuthenticated) => {
  if (!isAuthenticated) activeKind.value = null
})

const openHelp = (item: BaseMenuItem) => {
  if (item.value === 'faq' || item.value === 'documentation') {
    activeKind.value = item.value
  }
}

const closeHelp = async () => {
  activeKind.value = null
  await nextTick()
  menuRoot.value?.querySelector<HTMLButtonElement>('[aria-haspopup="menu"]')?.focus()
}
</script>
