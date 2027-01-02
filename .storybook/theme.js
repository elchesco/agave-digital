import { create } from 'storybook/theming/create';

const marca = {
  brandTitle: 'Agave Digital · AWS User Group Jalisco',
  brandUrl: 'https://github.com/elchesco/agave-digital',
  brandImage: 'assets/logos/ug-jalisco.png',
  brandTarget: '_self',
  colorPrimary: '#ff9900',
  appBorderRadius: 10,
  inputBorderRadius: 8,
  fontBase: 'Montserrat, "Helvetica Neue", Arial, sans-serif',
  fontCode: '"Share Tech Mono", ui-monospace, monospace',
};

const noche = create({
  ...marca,
  base: 'dark',
  colorSecondary: '#9e6bff',
  appBg: '#0d0b1f',
  appContentBg: '#12102a',
  appPreviewBg: '#0d0b1f',
  appBorderColor: '#2c2160',
  textColor: '#ffffff',
  textMutedColor: '#c9c2e8',
  textInverseColor: '#0d0b1f',
  barBg: '#12102a',
  barTextColor: '#c9c2e8',
  barSelectedColor: '#ff9900',
  barHoverColor: '#ffb240',
  inputBg: '#1b1738',
  inputBorder: '#34305a',
  inputTextColor: '#ffffff',
  buttonBg: '#1b1738',
  buttonBorder: '#34305a',
  booleanBg: '#1b1738',
  booleanSelectedBg: '#ff9900',
});

export const dia = create({
  ...marca,
  base: 'light',
  colorSecondary: '#6b35e8',
  appBg: '#f7f4ff',
  appContentBg: '#ffffff',
  appPreviewBg: '#f7f4ff',
  appBorderColor: '#dcd5f0',
  textColor: '#16132e',
  textMutedColor: '#5a5478',
  textInverseColor: '#ffffff',
  barBg: '#ffffff',
  barTextColor: '#5a5478',
  barSelectedColor: '#a85a00',
  barHoverColor: '#a85a00',
  inputBg: '#ffffff',
  inputBorder: '#dcd5f0',
  inputTextColor: '#16132e',
  buttonBg: '#ffffff',
  buttonBorder: '#dcd5f0',
  booleanBg: '#e6dcff',
  booleanSelectedBg: '#ff9900',
});

export default noche;
