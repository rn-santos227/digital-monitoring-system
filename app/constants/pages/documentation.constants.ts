import type { HelpSection } from '~/constants/ui.constants'
import {
  ACCOUNT_TYPE_PRIVILEGES,
  BACKUP_PRIVILEGES,
  BATTALION_PRIVILEGES,
  COMPANY_PRIVILEGES,
  DEPLOYMENT_PRIVILEGES,
  ENGAGEMENT_PRIVILEGES,
  EQUIPMENT_PRIVILEGES,
  PERSONNEL_PRIVILEGES,
  RANK_PRIVILEGES,
  SETTINGS_PRIVILEGES,
  TRAINING_PRIVILEGES,
  USER_PROFILE_PRIVILEGES,
} from '~/constants/privileges.constants'
import { ROUTE_PATHS } from '~/constants/routes.constants'

export const DOCUMENTATION_SECTIONS: readonly HelpSection[] = [
  {
    id: 'getting-started',
    title: 'Getting started',
    articles: [
      {
        id: 'navigation',
        title: 'Find your way around',
        paragraphs: ['Use the sidebar to open the modules available to your account. The sidebar can be minimized to give the current page more space. Open Help in the header to return to the FAQ or this documentation.'],
      },
      {
        id: 'own-account',
        title: 'Manage your own account',
        paragraphs: ['Open the account menu in the header and choose My Account or Profile. Select the appropriate tab to change your details, email, preferences, or password. Save each change and review any validation message. Choose Logout when you finish your session.'],
      },
      {
        id: 'access',
        title: 'Understand your access',
        paragraphs: ['Your account types control access to pages and actions. Documentation sections and instructions appear only when your current account can use the associated feature. Contact your administrator if your duties require additional access.'],
      },
    ],
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    route: ROUTE_PATHS.home,
    articles: [
      {
        id: 'overview',
        title: 'Review monitoring summaries',
        paragraphs: ['Open Dashboard to review the monitoring widgets. Use the display options to choose visible widgets and the advanced parameters to adjust the available monitoring thresholds. Summary indicators help you identify records that need closer review.'],
      },
    ],
  },
  {
    id: 'personnel',
    title: 'Personnel',
    route: ROUTE_PATHS.personnel,
    articles: [
      {
        id: 'browse',
        title: 'Find and view personnel',
        paragraphs: ['Search or filter the Personnel list, then open a record to review its profile. Associated panels organize the available history, skills, training, deployment, engagement, and equipment information.'],
      },
      {
        id: 'create',
        title: 'Create a personnel record',
        requiredPermissions: PERSONNEL_PRIVILEGES.create,
        paragraphs: ['Use the create action on Personnel.'],
        steps: ['Enter the identifying information and other required fields.', 'Review the values and save the record.', 'Check the new record in the list before adding further associated information.'],
      },
      {
        id: 'update',
        title: 'Update details, history, and skills',
        requiredPermissions: PERSONNEL_PRIVILEGES.edit,
        paragraphs: ['Use the update action to correct personnel details. In the profile, use the history and skills panels to maintain the corresponding entries. Review the dates and descriptions before saving.'],
      },
      {
        id: 'feedback',
        title: 'Record personnel feedback',
        requiredPermissions: PERSONNEL_PRIVILEGES.feedback,
        paragraphs: ['Open the feedback panel on a personnel profile and use its feedback action. Enter the feedback and save, then review the saved entry.'],
      },
      {
        id: 'delete',
        title: 'Delete a personnel record',
        requiredPermissions: PERSONNEL_PRIVILEGES.delete,
        paragraphs: ['Use the delete action for the intended record and review the confirmation carefully. If the system reports related records or another restriction, resolve the stated issue before trying again.'],
      },
      {
        id: 'ranks',
        title: 'View ranks',
        requiredPermissions: RANK_PRIVILEGES.view,
        paragraphs: ['Use the Ranks tab on Personnel to review the available ranks.'],
      },
      {
        id: 'create-rank',
        title: 'Create a rank',
        requiredPermissions: [...RANK_PRIVILEGES.view, ...RANK_PRIVILEGES.create],
        paragraphs: ['Use the create rank action in the Ranks tab, complete the required information, and save.'],
      },
    ],
  },
  {
    id: 'service-statuses',
    title: 'Service & Employment Status',
    route: ROUTE_PATHS.serviceStatuses,
    articles: [
      {
        id: 'monitor-status',
        title: 'Review service and employment status',
        paragraphs: ['Open Service & Employment Status to review the personnel list and tactical map. Use the available filters to focus on the personnel you need to monitor. Assignment actions depend on your access to the relevant operational module.'],
      },
    ],
  },
  {
    id: 'battalions',
    title: 'Battalions',
    route: ROUTE_PATHS.units,
    requiredPermissions: BATTALION_PRIVILEGES.view,
    articles: [
      {
        id: 'view',
        title: 'Review battalion organization',
        paragraphs: ['Open Battalions & Companies and select the Battalions tab. Search for a battalion and open its view to review the available details and associated records.'],
      },
      {
        id: 'create',
        title: 'Create a battalion',
        requiredPermissions: BATTALION_PRIVILEGES.create,
        paragraphs: ['Use the create action in the Battalions tab, enter the required unit details, and save.'],
      },
      {
        id: 'update',
        title: 'Update a battalion',
        requiredPermissions: BATTALION_PRIVILEGES.edit,
        paragraphs: ['Use the battalion update action to change unit details. Check the selected battalion and save the changes.'],
      },
    ],
  },
  {
    id: 'companies',
    title: 'Companies',
    route: ROUTE_PATHS.units,
    requiredPermissions: COMPANY_PRIVILEGES.view,
    articles: [
      {
        id: 'view',
        title: 'Review company organization',
        paragraphs: ['Open Battalions & Companies and select the Companies tab. Search for a company and open its view to review the available details and associated records.'],
      },
      {
        id: 'create',
        title: 'Create a company',
        requiredPermissions: COMPANY_PRIVILEGES.create,
        paragraphs: ['Use the create action in the Companies tab. Complete the required fields, including the battalion relationship where applicable, and save.'],
      },
      {
        id: 'update',
        title: 'Update a company',
        requiredPermissions: COMPANY_PRIVILEGES.edit,
        paragraphs: ['Use the company update action to change unit details. Review its battalion relationship and save the changes.'],
      },
    ],
  },
  {
    id: 'training',
    title: 'Training Records',
    route: ROUTE_PATHS.trainingRecords,
    articles: [
      {
        id: 'manage',
        title: 'Maintain participation records',
        paragraphs: ['Open the Records tab in Training Records. Training definitions describe an activity; participation records connect personnel to that activity.'],
        steps: ['Add a training record and select the relevant personnel and existing training.', 'Complete the required participation information and save.', 'Check the saved entry in the Records list.'],
      },
      {
        id: 'view-training',
        title: 'View training details',
        requiredPermissions: TRAINING_PRIVILEGES.view,
        paragraphs: ['Use the view action on a training record to review participation details. The Trainings and Categories tabs provide the corresponding activity definitions.'],
      },
      {
        id: 'update-record',
        title: 'Update participation records',
        requiredPermissions: TRAINING_PRIVILEGES.edit,
        paragraphs: ['Use the update action on the intended training record. Check the personnel, training, and participation information before saving.'],
      },
      {
        id: 'create-training',
        title: 'Create trainings and categories',
        requiredPermissions: [...TRAINING_PRIVILEGES.view, ...TRAINING_PRIVILEGES.create],
        paragraphs: ['Select the Trainings or Categories tab and use the create action. Complete the required details and save. Trainings can then be selected when creating participation records.'],
      },
      {
        id: 'update-training',
        title: 'Update training definitions',
        requiredPermissions: [...TRAINING_PRIVILEGES.view, ...TRAINING_PRIVILEGES.edit],
        paragraphs: ['Open the Trainings tab and use the update action for the intended training. Check its details and dates, then save.'],
      },
    ],
  },
  {
    id: 'deployments',
    title: 'Deployment Records',
    route: ROUTE_PATHS.deploymentRecords,
    articles: [
      {
        id: 'manage',
        title: 'Review deployments and personnel assignments',
        paragraphs: ['Use the Deployments and Records tabs in Deployment Records to find operations and their associated personnel. Use the page search and filters to narrow the lists.'],
      },
      {
        id: 'view',
        title: 'View deployment details',
        requiredPermissions: DEPLOYMENT_PRIVILEGES.view,
        paragraphs: ['Open the deployment or assignment record to review the operation, dates, status, and deployment area.'],
      },
      {
        id: 'create',
        title: 'Create deployments and assignments',
        requiredPermissions: DEPLOYMENT_PRIVILEGES.create,
        paragraphs: ['Use the create action in the Deployments tab to add an operation. Complete its required details and save. In the Records tab, create a deployment record linking the relevant personnel to the deployment.'],
      },
      {
        id: 'update',
        title: 'Update deployment details and locations',
        requiredPermissions: DEPLOYMENT_PRIVILEGES.edit,
        paragraphs: ['Use the detail or location update action on the intended deployment or deployment record. Review the operation and location values before saving.'],
      },
    ],
  },
  {
    id: 'engagements',
    title: 'Engagement Records',
    route: ROUTE_PATHS.engagementRecords,
    articles: [
      {
        id: 'manage',
        title: 'Review engagements and participation',
        paragraphs: ['Use the Engagements and Records tabs in Engagement Records to find engagements and their associated personnel. Use the page search and filters to narrow the lists.'],
      },
      {
        id: 'view',
        title: 'View engagement details',
        requiredPermissions: ENGAGEMENT_PRIVILEGES.view,
        paragraphs: ['Open an engagement or participation record to review its details and associated personnel information.'],
      },
      {
        id: 'create',
        title: 'Create engagements and participation records',
        requiredPermissions: ENGAGEMENT_PRIVILEGES.create,
        paragraphs: ['Use the create action in the Engagements tab and complete the required details. In the Records tab, create an engagement record for the relevant personnel and engagement. Review each record before saving.'],
      },
      {
        id: 'update',
        title: 'Update engagement information',
        requiredPermissions: ENGAGEMENT_PRIVILEGES.edit,
        paragraphs: ['Use the update action on the engagement or participation record. Review the changed values and save.'],
      },
    ],
  },
  {
    id: 'equipment',
    title: 'Equipment inventory',
    route: ROUTE_PATHS.equipmentAssets,
    articles: [
      {
        id: 'structure',
        title: 'Understand categories, items, and assets',
        paragraphs: ['Equipment Categories group equipment types. Equipment Items describe equipment within a category. Equipment Assets track individual units with their identifiers, status, serviceability, and location. Use the corresponding sidebar page to search and view each level.'],
      },
      {
        id: 'create',
        title: 'Add inventory',
        requiredPermissions: EQUIPMENT_PRIVILEGES.create,
        paragraphs: ['Use the create action on the relevant equipment page.'],
        steps: ['Create or locate the appropriate equipment category.', 'Create or locate the equipment item within that category.', 'Add an equipment asset for each tracked unit and check its identifying details before saving.'],
      },
      {
        id: 'update',
        title: 'Update inventory details',
        requiredPermissions: EQUIPMENT_PRIVILEGES.edit,
        paragraphs: ['Use the update action on the appropriate category, item, or asset. For assets, keep status, serviceability, and current location accurate. Review the saved record after making a change.'],
      },
      {
        id: 'delete',
        title: 'Delete inventory records',
        requiredPermissions: EQUIPMENT_PRIVILEGES.delete,
        paragraphs: ['Use the delete action on the intended record and review the confirmation. Related usage can prevent deletion; follow the displayed message to resolve the restriction.'],
      },
    ],
  },
  {
    id: 'issuances',
    title: 'Equipment Issuances',
    route: ROUTE_PATHS.equipmentIssuances,
    articles: [
      {
        id: 'view',
        title: 'Review equipment assignments',
        paragraphs: ['Open Equipment Issuances and use its search and filters to locate an issuance. Open the record to review the equipment, recipient, dates, and recorded status.'],
      },
      {
        id: 'create',
        title: 'Create an issuance',
        requiredPermissions: EQUIPMENT_PRIVILEGES.issue,
        paragraphs: ['Use the create action to issue equipment. Check the selected equipment and recipient, complete the required fields, and save. Review any availability or validation warning before continuing.'],
      },
      {
        id: 'update',
        title: 'Update an issuance',
        requiredPermissions: EQUIPMENT_PRIVILEGES.mutateIssuance,
        paragraphs: ['Use the update action on an existing issuance to maintain its details. Review the equipment, recipient, and return information before saving.'],
      },
    ],
  },
  {
    id: 'incidents',
    title: 'Incident Tracking',
    route: ROUTE_PATHS.incidents,
    articles: [
      {
        id: 'view',
        title: 'Find and review incidents',
        paragraphs: ['Use Incident Tracking to search and filter equipment incidents. Open an incident to review its details and the associated equipment, personnel, deployment, location, and status information.'],
      },
      {
        id: 'create',
        title: 'Record an incident',
        requiredPermissions: EQUIPMENT_PRIVILEGES.create,
        paragraphs: ['Use the create incident action. Complete the incident details, select the relevant equipment and other required associations, and save.'],
      },
      {
        id: 'update',
        title: 'Maintain an incident',
        requiredPermissions: EQUIPMENT_PRIVILEGES.edit,
        paragraphs: ['Use the relevant update action to maintain incident details, equipment, personnel, deployment, location, or status. Check the selected incident and save each change.'],
      },
    ],
  },
  {
    id: 'users',
    title: 'User profiles',
    route: ROUTE_PATHS.users,
    requiredPermissions: USER_PROFILE_PRIVILEGES.view,
    articles: [
      {
        id: 'view',
        title: 'Review user profiles',
        paragraphs: ['Open Users Management and select the user profiles tab. Search for a user and review the profile and assigned account types.'],
      },
      {
        id: 'create',
        title: 'Create a user profile',
        requiredPermissions: USER_PROFILE_PRIVILEGES.create,
        paragraphs: ['Use the create user action, complete the required details, and select the appropriate account types. Review the assigned access before saving.'],
      },
      {
        id: 'update',
        title: 'Maintain user accounts',
        requiredPermissions: USER_PROFILE_PRIVILEGES.edit,
        paragraphs: ['Use the available user actions to update profile details, change a password, or change activation status. Confirm the selected user before saving or confirming the action.'],
      },
    ],
  },
  {
    id: 'account-types',
    title: 'Account types and privileges',
    route: ROUTE_PATHS.users,
    requiredPermissions: ACCOUNT_TYPE_PRIVILEGES.view,
    articles: [
      {
        id: 'view',
        title: 'Review account types',
        paragraphs: ['Open Users Management and select the Account Types tab. Account types group privileges that determine which features their assigned users can access.'],
      },
      {
        id: 'create',
        title: 'Create an account type',
        requiredPermissions: ACCOUNT_TYPE_PRIVILEGES.create,
        paragraphs: ['Use the create account type action, enter its details, and select the required privileges from the grouped checklist. Review the selected privileges and save.'],
      },
      {
        id: 'update',
        title: 'Update privileges',
        requiredPermissions: ACCOUNT_TYPE_PRIVILEGES.edit,
        paragraphs: ['Open the account type update action. Adjust its details and selected privileges, then save. Affected users should sign in again to refresh their session access.'],
      },
    ],
  },
  {
    id: 'audit',
    title: 'Audit Trail',
    route: ROUTE_PATHS.auditTrail,
    articles: [
      {
        id: 'review',
        title: 'Review recorded activity',
        paragraphs: ['Open Audit Trail and use the available search, filters, and pagination to locate activity. Open an entry to review the recorded action and outcome. Audit records help trace system activity when investigating a change or failure.'],
      },
    ],
  },
  {
    id: 'reports',
    title: 'Graphs & Reports',
    route: ROUTE_PATHS.reports,
    articles: [
      {
        id: 'review',
        title: 'Review and print reports',
        paragraphs: ['Open Graphs & Reports and select the personnel or equipment tab. Apply a date range to focus the report, or clear it to restore the default range. Review the charts and summary metrics, then use the print action to open the browser print dialog.'],
      },
    ],
  },
  {
    id: 'settings',
    title: 'Settings and backups',
    route: ROUTE_PATHS.settings,
    articles: [
      {
        id: 'application',
        title: 'Configure application settings',
        requiredPermissions: SETTINGS_PRIVILEGES.update,
        paragraphs: ['Open Settings to configure application details, timezone, locale, date and time formats, theme, density, page size, and default map position. Review the values and choose Save Settings.'],
      },
      {
        id: 'backup',
        title: 'Download a database backup',
        requiredPermissions: BACKUP_PRIVILEGES.download,
        paragraphs: ['Open Settings and choose Download Backup. Wait for the file to be prepared and downloaded. The export contains database records and excludes authentication session tokens and uploaded file contents. Store the file securely because it may contain sensitive personnel information.'],
      },
    ],
  },
]
