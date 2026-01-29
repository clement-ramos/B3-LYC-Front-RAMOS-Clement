export default defineNuxtRouteMiddleware((to) => {
  type Locale = 'fr' | 'en'
  const defaultLocale = 'fr'

  const detectLocale = (path: string) => {
    const re = /^\/(fr|en)(?=\/|$)/
    const exec = re.exec(path)

    const localeFromPath = exec?.[1] as Locale | undefined
    const detectedLocale = localeFromPath ?? defaultLocale

    let strippedPath = path
    if (localeFromPath) {
      const prefix = `/${localeFromPath}`
      strippedPath = path === prefix ? '/' : path.slice(prefix.length)
    }

    return { locale: detectedLocale, path: strippedPath }
  }

  const withLocale = (target: string, locale: string) =>
    locale === defaultLocale ? target : `/${locale}${target}`

  // Protect everything under /admin (locale-aware)
  const { locale, path: normalizedPath } = detectLocale(to.path)
  if (!normalizedPath.startsWith('/admin')) return

  const { status, data } = useAuth()

  if (status.value === 'unauthenticated') {
    return navigateTo(withLocale('/login', locale))
  }

  const role = (data.value?.user as any)?.role
  if (role !== 'ADMIN') {
    return navigateTo(withLocale('/', locale))
  }
})
