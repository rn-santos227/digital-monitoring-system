import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { useHelpContent } from '@/app/composables/useHelpContent'
import { DOCUMENTATION_SECTIONS, FAQ_SECTIONS } from '@/app/constants/page.constants'
import { PRIVILEGE_CODES } from '@/app/constants/privileges.constants'
import type { HelpKind } from '@/app/constants/ui.constants'
import { useAuthStore } from '@/app/stores/auth'

const signIn = (permissionCodes: string[]) => {
  const auth = useAuthStore()
  auth.currentUser = {
    id: 'reader',
    email: 'reader@example.test',
    fullName: 'Reader',
    accountTypeCodes: ['operator'],
    permissionCodes,
  }
  return auth
}

beforeEach(() => setActivePinia(createPinia()))

describe('permission-aware help content', () => {
  it('offers general help to signed-in users with no privileges and nothing after logout', () => {
    const auth = signIn([])
    const docs = useHelpContent('documentation')
    expect(docs.sections.value.map((section) => section.id)).toEqual([
      'getting-started', 'dashboard', 'reports',
    ])
    expect(useHelpContent('faq').sections.value.map((section) => section.id)).toEqual(['account'])
    auth.currentUser = null
    expect(docs.sections.value).toEqual([])
  })

  it('hides mutation instructions from a personnel reader, including search matches', () => {
    signIn(['personnel.view'])
    const docs = useHelpContent('documentation')
    expect(docs.sections.value.find((section) => section.id === 'personnel')?.articles.map((article) => article.id)).toEqual(['browse'])
    docs.searchQuery.value = 'Create a personnel record'
    expect(docs.sections.value).toEqual([])
    docs.searchQuery.value = '  FIND AND VIEW PERSONNEL  '
    expect(docs.sections.value.map((section) => section.id)).toEqual(['personnel'])
  })

  it('requires access to the containing page as well as the individual action', () => {
    signIn(['personnel.create', 'equipment.issue', 'training.create', 'training.view'])
    const docs = useHelpContent('documentation')
    const ids = docs.sections.value.map((section) => section.id)
    expect(ids).not.toContain('personnel')
    expect(ids).not.toContain('issuances')
    expect(ids).not.toContain('training')
  })

  it('filters tabs separately on pages with any-permission access', () => {
    signIn(['account_type.view', 'company.view', 'backup.download'])
    const docs = useHelpContent('documentation')
    const ids = docs.sections.value.map((section) => section.id)
    expect(ids).toContain('account-types')
    expect(ids).toContain('companies')
    expect(ids).not.toContain('users')
    expect(ids).not.toContain('battalions')
    expect(docs.sections.value.find((section) => section.id === 'settings')?.articles.map((article) => article.id)).toEqual(['backup'])
  })

  it('shows application settings without backup instructions when only settings access is granted', () => {
    signIn(['settings.update'])
    const docs = useHelpContent('documentation')
    expect(docs.sections.value.find((section) => section.id === 'settings')?.articles.map((article) => article.id)).toEqual(['application'])
    const faq = useHelpContent('faq')
    faq.searchQuery.value = 'backup'
    expect(faq.sections.value).toEqual([])
  })

  it('follows separate create and update requirements for issuances', () => {
    const auth = signIn(['equipment.view', 'equipment.issue'])
    const docs = useHelpContent('documentation')
    const articleIds = () => docs.sections.value.find((section) => section.id === 'issuances')?.articles.map((article) => article.id)
    expect(articleIds()).toEqual(['view', 'create'])
    auth.currentUser?.permissionCodes.push('equipment.manage')
    expect(articleIds()).toEqual(['view', 'create', 'update'])
    if (auth.currentUser) auth.currentUser.permissionCodes = ['equipment.view', 'equipment.manage']
    expect(articleIds()).toEqual(['view'])
  })

  it('does not expose operational create or update instructions with manage access alone', () => {
    signIn(['training.manage', 'deployment.manage', 'engagement.manage'])
    const docs = useHelpContent('documentation')
    for (const id of ['training', 'deployments', 'engagements']) {
      expect(docs.sections.value.find((section) => section.id === id)?.articles.map((article) => article.id)).toEqual(['manage'])
    }
  })

  it('removes search results immediately when privileges are revoked', () => {
    const auth = signIn(['personnel.view', 'personnel.create'])
    const docs = useHelpContent('documentation')
    docs.searchQuery.value = 'Create a personnel record'
    expect(docs.sections.value).toHaveLength(1)
    if (auth.currentUser) auth.currentUser.permissionCodes = ['personnel.view']
    expect(docs.sections.value).toEqual([])
  })

  it('switches between FAQ and documentation and searches instruction steps', () => {
    signIn(['equipment.view', 'equipment.create'])
    const kind = ref<HelpKind>('documentation')
    const help = useHelpContent(kind)
    help.searchQuery.value = 'each tracked unit'
    expect(help.sections.value.map((section) => section.id)).toEqual(['equipment'])
    kind.value = 'faq'
    expect(help.sections.value).toEqual([])
    help.searchQuery.value = 'difference between'
    expect(help.sections.value[0]?.articles[0]?.id).toBe('item-vs-asset')
  })

  it('keeps every documented section for a fully privileged user without mutating source content', () => {
    signIn(Object.values(PRIVILEGE_CODES))
    const original = JSON.stringify([DOCUMENTATION_SECTIONS, FAQ_SECTIONS])
    const docs = useHelpContent('documentation')
    expect(docs.sections.value).toHaveLength(DOCUMENTATION_SECTIONS.length)
    expect(useHelpContent('faq').sections.value).toHaveLength(FAQ_SECTIONS.length)
    docs.searchQuery.value = 'backup'
    expect(docs.sections.value.map((section) => section.id)).toEqual(['settings'])
    expect(JSON.stringify([DOCUMENTATION_SECTIONS, FAQ_SECTIONS])).toBe(original)
  })
})
