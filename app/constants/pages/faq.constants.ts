import type { HelpSection } from '~/constants/ui.constants'
import { BACKUP_PRIVILEGES, EQUIPMENT_PRIVILEGES, PERSONNEL_PRIVILEGES } from '~/constants/privileges.constants'
import { ROUTE_PATHS } from '~/constants/routes.constants'

export const FAQ_SECTIONS: readonly HelpSection[] = [
  {
    id: 'account',
    title: 'Account and access',
    articles: [
      {
        id: 'missing-feature',
        title: 'Why can I not see a page or an action?',
        paragraphs: [
          'Your assigned account types determine which pages and actions you can use. These help topics follow the same access rules.',
          'If you need additional access for your duties, contact your system administrator. After access is changed, sign in again to refresh your session.',
        ],
      },
      {
        id: 'change-profile',
        title: 'How do I change my profile or password?',
        paragraphs: ['Open the account menu in the header and choose My Account or Profile. Use the relevant tab to update your details, email, preferences, or password, then save your changes.'],
      },
      {
        id: 'session-expired',
        title: 'What should I do when my session expires?',
        paragraphs: ['Sign in again to continue. If you were editing a record, reopen it and check its saved values before submitting again. Use Logout in the account menu when you finish working.'],
      },
      {
        id: 'save-failed',
        title: 'What should I do if a save fails?',
        paragraphs: ['Read the warning or error shown in the form, check the required fields, and correct the indicated values. If the problem continues, check your connection and contact your administrator with the error message.'],
      },
    ],
  },
  {
    id: 'find-personnel',
    title: 'Personnel',
    route: ROUTE_PATHS.personnel,
    articles: [
      {
        id: 'personnel-search',
        title: 'How do I find a personnel record?',
        paragraphs: ['Open Personnel from the sidebar. Use the page search and filters to narrow the list, then open the record to review its profile and associated information.'],
      },
      {
        id: 'personnel-edit',
        title: 'How do I correct personnel details?',
        requiredPermissions: PERSONNEL_PRIVILEGES.edit,
        paragraphs: ['Use the personnel record update action, correct the relevant fields, and save. Review the record afterward to confirm the change.'],
      },
    ],
  },
  {
    id: 'equipment',
    title: 'Equipment',
    route: ROUTE_PATHS.equipmentAssets,
    articles: [
      {
        id: 'item-vs-asset',
        title: 'What is the difference between an equipment item and an asset?',
        paragraphs: ['A category groups equipment. An equipment item describes a type of equipment within a category. An asset represents an individual tracked unit with its own identifier, status, serviceability, and location.'],
      },
      {
        id: 'issue-equipment',
        title: 'How do I issue equipment?',
        requiredPermissions: EQUIPMENT_PRIVILEGES.issue,
        paragraphs: ['Open Equipment Issuances and use the create action. Select the equipment and recipient, complete the required issue details, and save. Check the issuance record to confirm the assignment.'],
      },
    ],
  },
  {
    id: 'backups',
    title: 'Database backups',
    route: ROUTE_PATHS.settings,
    requiredPermissions: BACKUP_PRIVILEGES.download,
    articles: [
      {
        id: 'download-backup',
        title: 'What does a downloaded backup contain?',
        paragraphs: ['Use Download Backup in Settings to export database records. The file excludes authentication session tokens and uploaded file contents. Store it securely because it may contain sensitive personnel information.'],
      },
    ],
  },
]
