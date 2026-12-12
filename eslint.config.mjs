import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt().append({
  files: ['app/**', 'server/**', 'shared/**'],
  rules: {
    'complexity': ['error', 10],
    'max-depth': ['error', 3],
    'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
    'max-lines-per-function': ['error', { max: 40, skipBlankLines: true, skipComments: true }],
    'max-nested-callbacks': ['error', 3],
    'max-params': ['error', 4],
  },
})
