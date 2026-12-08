import type { BaseMenuItem, HelpKind } from '~/constants/ui.constants'

export const HELP_MENU_LABEL = 'Help'

export const HELP_MENU_ITEMS: BaseMenuItem[] = [
  { label: 'FAQ', value: 'faq' },
  { label: 'Documentation', value: 'documentation' },
]

export const HELP_MODAL_COPY: Readonly<Record<HelpKind, {
  title: string
  description: string
  searchLabel: string
  searchPlaceholder: string
}>> = Object.freeze({
  faq: {
    title: 'Frequently Asked Questions',
    description: 'Quick answers for the features available to your account.',
    searchLabel: 'Search FAQ',
    searchPlaceholder: 'Search questions and answers...',
  },
  documentation: {
    title: 'Documentation',
    description: 'Guides for the features available to your account. Sections reflect your current permissions.',
    searchLabel: 'Search documentation',
    searchPlaceholder: 'Search topics and instructions...',
  },
})

export const HELP_EMPTY_MESSAGE = 'No matching topics are available. Try a different search.'
export const HELP_CLEAR_SEARCH_LABEL = 'Clear search'
export const HELP_CLOSE_LABEL = 'Close'
export const HELP_OPEN_PAGE_LABEL = 'Open page'
