// @vitest-environment happy-dom
import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import HelpMenu from '@/app/components/help/HelpMenu.vue'
import HelpModal from '@/app/components/help/HelpModal.vue'
import { useAuthStore } from '@/app/stores/auth'

let wrapper: VueWrapper | undefined
const navigateTo = vi.fn().mockResolvedValue(undefined)
const globalOptions = { stubs: { BaseIcon: true, transition: false } }

beforeEach(() => {
  setActivePinia(createPinia())
  vi.stubGlobal('navigateTo', navigateTo)
  navigateTo.mockClear()
  useAuthStore().currentUser = {
    id: 'reader',
    email: 'reader@example.test',
    fullName: 'Reader',
    accountTypeCodes: [],
    permissionCodes: ['personnel.view'],
  }
})

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
  vi.unstubAllGlobals()
})

const findButton = (label: string) => {
  const button = Array.from(document.querySelectorAll('button')).find((item) => item.textContent?.trim() === label)
  if (!button) throw new Error(`Missing button: ${label}`)
  return button
}

describe('help modals', () => {
  it('opens FAQ and documentation from the Help menu and closes each modal', async () => {
    wrapper = mount(HelpMenu, { attachTo: document.body, global: globalOptions })
    findButton('Help').click()
    await nextTick()
    findButton('FAQ').click()
    await nextTick()
    expect(document.querySelector('[role="dialog"]')?.textContent).toContain('Frequently Asked Questions')
    findButton('Close').click()
    await nextTick()
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement).toBe(findButton('Help'))
    findButton('Help').click()
    await nextTick()
    findButton('Documentation').click()
    await nextTick()
    expect(document.querySelector('[role="dialog"]')?.textContent).toContain('Documentation')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.body.dataset.modalCount).toBeUndefined()
  })

  it('searches only authorized content, expands matches, and clears an empty result', async () => {
    wrapper = mount(HelpModal, { props: { kind: 'documentation' }, attachTo: document.body, global: globalOptions })
    const search = document.querySelector('input')
    if (!search) throw new Error('Missing search input')
    expect(document.activeElement).toBe(search)
    expect(document.querySelector('.max-h-\\[70vh\\].overflow-y-auto')).not.toBeNull()
    search.value = 'Create a personnel record'
    search.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(document.querySelector('[role="status"]')?.textContent).toContain('No matching topics')
    expect(document.body.textContent).not.toContain('Create a personnel record')
    findButton('Clear search').click()
    await nextTick()
    search.value = 'Find and view personnel'
    search.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(document.body.textContent).toContain('Find and view personnel')
    expect(document.body.textContent).not.toContain('Equipment inventory')
    findButton('Open page').click()
    await nextTick()
    expect(navigateTo).toHaveBeenCalledWith('/personnel')
  })

  it('removes visible content and the Help menu when access is revoked', async () => {
    wrapper = mount(HelpMenu, { attachTo: document.body, global: globalOptions })
    findButton('Help').click()
    await nextTick()
    findButton('Documentation').click()
    await nextTick()
    findButton('Personnel').click()
    await nextTick()
    expect(document.body.textContent).toContain('Find and view personnel')
    const auth = useAuthStore()
    if (auth.currentUser) auth.currentUser.permissionCodes = []
    await nextTick()
    expect(document.body.textContent).not.toContain('Find and view personnel')
    auth.currentUser = null
    await nextTick()
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.body.textContent).not.toContain('Help')
  })

  it('keeps keyboard focus inside the dialog and restores focus when unmounted', async () => {
    const trigger = document.createElement('button')
    document.body.append(trigger)
    trigger.focus()
    wrapper = mount(HelpModal, { props: { kind: 'faq' }, attachTo: document.body, global: globalOptions })
    const first = document.querySelector<HTMLButtonElement>('[aria-label="Close modal"]')
    const last = findButton('Close')
    last.focus()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', cancelable: true }))
    expect(document.activeElement).toBe(first)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, cancelable: true }))
    expect(document.activeElement).toBe(last)
    trigger.focus()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', cancelable: true }))
    expect(document.activeElement).toBe(first)
    wrapper.unmount()
    wrapper = undefined
    expect(document.activeElement).toBe(trigger)
  })
})
