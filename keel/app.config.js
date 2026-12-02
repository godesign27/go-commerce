const identity = require('./src/identity.json')

module.exports = {
  name: identity.name,
  slug: 'keel-local',
  version: '0.1.0',
  userInterfaceStyle: 'light',
  ios: { supportsTablet: true, bundleIdentifier: 'com.gocommerce.keel.local' },
}
