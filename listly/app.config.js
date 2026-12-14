// Build-time configuration on top of app.json (docs/compliance/SAFARI_EXTENSION_SECURITY_PLAN.md).
//
// The Listly Safari extension (targets/safari) fills marketplace sell pages. It isn't authorized for production
// (docs/compliance/MARKETPLACE_AUTHORIZATION_REGISTER.md), so it's compiled in only when BOTH are set:
//   LISTLY_BUILD=development  and  LISTLY_DEV_EXTENSION=1
// Every other build, including one with no variables set, is a production build without the extension.
// The choice is fixed when the app is built. Nothing at runtime, on the server or over the air can switch it
// on (the app has no expo-updates; if that's ever added, keep this check native-side).
//
// After changing these variables, run `npx expo prebuild --clean` so an old ios/ folder doesn't keep the target.

module.exports = ({ config }) => {
  const development = process.env.LISTLY_BUILD === 'development'
  const devExtension = development && process.env.LISTLY_DEV_EXTENSION === '1'
  const plugins = (config.plugins ?? []).filter((p) => devExtension || (Array.isArray(p) ? p[0] : p) !== '@bacons/apple-targets')
  return {
    ...config,
    plugins,
    extra: {
      ...(config.extra ?? {}),
      listlyBuild: development ? 'development' : 'production',
      listlyDevExtension: devExtension,
    },
  }
}
