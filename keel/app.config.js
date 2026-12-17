const identity = require('./src/identity.json')

const MICROPHONE = 'Keel uses the microphone so you can describe a job out loud.'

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
      microphonePermission: MICROPHONE,
      speechRecognitionPermission: 'Keel turns what you say into text on this iPhone to draft your estimate.',
    }],
    // Shares the estimate PDF through the iOS share sheet (R-19).
    'expo-sharing',
    // Receipt photos on costs (R-36): the camera, or the photo library (no library permission needed on iOS 14+).
    ['expo-image-picker', {
      cameraPermission: 'Keel uses the camera so you can photograph a receipt for a job cost.',
      photosPermission: 'Keel opens your photos so you can attach a receipt to a job cost.',
      // Not false: that deletes the microphone permission for the whole app, and tap to talk needs it.
      microphonePermission: MICROPHONE,
    }],
  ],
}
