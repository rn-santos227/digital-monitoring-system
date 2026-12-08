import { computed, ref, toValue, type MaybeRefOrGetter } from 'vue'
import { DOCUMENTATION_SECTIONS, FAQ_SECTIONS } from '~/constants/page.constants'
import type { HelpAccess, HelpKind } from '~/constants/ui.constants'
import { useAuthStore } from '~/stores/auth'
import { filterHelpSections } from '~/utils/help-content'

export const useHelpContent = (kind: MaybeRefOrGetter<HelpKind>) => {
  const authStore = useAuthStore()
  const searchQuery = ref('')

  const hasAccess = (access: HelpAccess) => access.requiredPermissionMode === 'any'
    ? authStore.hasAnyPermissionAccess(access.requiredPermissions)
    : authStore.hasPermissionAccess(access.requiredPermissions)

  const sections = computed(() => {
    if (!authStore.isAuthenticated) return []

    const source = toValue(kind) === 'faq' ? FAQ_SECTIONS : DOCUMENTATION_SECTIONS
    return filterHelpSections(source, hasAccess, searchQuery.value)
  })

  return { searchQuery, sections }
}
