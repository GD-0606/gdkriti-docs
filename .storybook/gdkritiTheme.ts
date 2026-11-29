import { tokens } from '@gdkriti/tokens';
import { create } from 'storybook/theming';

const { palette, font, radius } = tokens;

/**
 * Storybook UI (sidebar, toolbar) theme with GDkriti branding.
 * Colours come from @gdkriti/tokens, so the brand stays in sync with the library.
 */
export const gdkritiTheme = create({
  base: 'light',
  brandTitle: `<span style="display:block;font-size:20px;font-weight:700;color:${palette.indigo['600']}">GDkriti</span><span style="display:block;font-size:12px;font-weight:400;color:${palette.gray['600']}">कृति · creations by GD</span>`,
  brandUrl: 'https://github.com/GD-0606/gdkriti-docs',
  brandTarget: '_self',

  colorPrimary: palette.indigo['600'],
  colorSecondary: palette.indigo['600'],

  appBg: palette.gray['50'],
  appContentBg: palette.white,
  appBorderColor: palette.gray['200'],
  appBorderRadius: Number.parseFloat(radius.md) * 16,

  textColor: palette.gray['900'],
  textMutedColor: palette.gray['600'],
  barSelectedColor: palette.indigo['600'],

  fontBase: font.family.sans.join(', '),
  fontCode: font.family.mono.join(', '),
});
