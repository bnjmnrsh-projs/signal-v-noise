module.exports = {
  extends: [
    'stylelint-config-standard',
    'stylelint-config-property-sort-order-smacss',
    'stylelint-config-html'
  ],
  plugins: [
    'stylelint-high-performance-animation',
    'stylelint-no-unsupported-browser-features',
    'stylelint-use-nesting'
  ],
  rules: {
    // Allow state prefix classes (e.g. .-is-revealed) and camelCase utility suffixes (e.g. .has-overflowY)
    'selector-class-pattern': [
      '^-?[a-z][a-zA-Z0-9-]*$',
      {
        message: 'Expected class selector to match project naming convention'
      }
    ],
    // browserslist supported (css-nesting & range syntax are compiled by Parcel/LightningCSS)
    'plugin/no-unsupported-browser-features': [
      true,
      {
        severity: 'warning',
        ignorePartialSupport: true,
        ignore: ['css-nesting', 'css-media-range-syntax']
      }
    ],
    // nesting & order
    'csstools/use-nesting': 'always',

    // animations
    'plugin/no-low-performance-animation-properties': [
      true,
      {
        ignoreProperties: [
          'color',
          'background-color',
          'background-position',
          'box-shadow',
          'visibility'
        ]
      }
    ]
  }
}
