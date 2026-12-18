module.exports = {
  root: true,
  env: {
    node: true
  },
  'extends': [
    'plugin:vue/essential',
    'eslint:recommended'
  ],
  rules: {
    "vue/multi-word-component-names": ["error", {"ignores": ["Acircle", "Cat", "Circle", "Credit", "Detail", "Footer", "Guage", "Header", "Home", "Index", "List", "Loading1", "Loading2", "News", "Photoset", "Pullto", "Radar", "Scroll", "Search", "Share", "Slider", "Timeline", "loading", "test", "turntable"]}],
    // babel.config.js strips debug and warning calls from production bundles.
    'no-console': process.env.NODE_ENV === 'production' ? ['error', { allow: ['debug', 'warn'] }] : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off'
  },
  parserOptions: {
    parser: '@babel/eslint-parser'
  }
}
