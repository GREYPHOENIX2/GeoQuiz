module.exports = {
  presets: ['module:@react-native/babel-preset'], // correct for bare RN
  plugins: [
    'react-native-reanimated/plugin', // must be last
  ],
};