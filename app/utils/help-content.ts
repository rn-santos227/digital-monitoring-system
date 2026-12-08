import { ROUTE_PERMISSION_ANY_MATRIX, ROUTE_PERMISSION_MATRIX } from '~/constants/auth.constants'
import type { HelpAccess, HelpSection } from '~/constants/ui.constants'

type HasHelpAccess = (access: HelpAccess) => boolean

export const filterHelpSections = (
  sections: readonly HelpSection[],
  hasAccess: HasHelpAccess,
  query = '',
): HelpSection[] => {
  const search = query.trim().toLocaleLowerCase()

  return sections.flatMap((section) => {
    if (!hasAccess(section)) return []

    if (section.route && !hasAccess({
      requiredPermissions: ROUTE_PERMISSION_MATRIX[section.route],
      requiredPermissionMode: ROUTE_PERMISSION_ANY_MATRIX[section.route] ? 'any' : 'all',
    })) {
      return []
    }

    // Filter access before searching so hidden instructions never become results.
    const articles = section.articles.filter((article) => {
      if (!hasAccess(article)) return false
      if (!search) return true

      return [section.title, article.title, ...article.paragraphs, ...(article.steps ?? [])]
        .some((text) => text.toLocaleLowerCase().includes(search))
    })

    return articles.length > 0 ? [{ ...section, articles }] : []
  })
}
