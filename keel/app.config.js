const identity = require('./src/identity.json')

module.exports = {
  name: identity.name,
  slug: 'keel-local',
  version: '0.1.0',
  userInterfaceStyle: 'light',
  // keel-icon-6h-margin-steps.svg, rendered full-bleed at 1024 px with no transparency; iOS rounds the corners itself.
  icon: './assets/icon.png',
  ios: { supportsTablet: true, bundleIdentifier: 'com.gocommerce.keel.local' },
  plugins: [
    ['expo-speech-recognition', {
      microphonePermission: 'Keel uses the microphone so you can describe a job out loud.',
      speechRecognitionPermission: 'Keel turns what you say into text on this iPhone to draft your estimate.',
    }],
    // Shares the estimate PDF through the iOS share sheet (R-19).
    'expo-sharing',
  ],
}
