import { cssVar, cssVarName, themeNames, themes, tokens } from '@gdkriti/tokens';

import { Code, Swatch, TokenTable, tokenPaths } from './tokenHelpers';

/**
 * Semantic colours (`color.*`). The swatch uses `var(--gd-color-*)`, so it changes
 * with the theme toolbar. The last columns show each theme's resolved value.
 */
export function SemanticColors() {
  const paths = tokenPaths(Object.keys(themes.light.color).map((key) => `color.${key}`));

  return (
    <TokenTable
      caption="Semantic colours (follow the active theme)"
      columns={['Swatch', 'Token', 'CSS variable', ...themeNames]}
      rows={paths.map((path) => {
        const key = path.slice('color.'.length);
        return {
          key: path,
          cells: [
            <Swatch key="swatch" color={cssVar(path)} />,
            <Code key="path">{path}</Code>,
            <Code key="var">{cssVarName(path)}</Code>,
            ...themeNames.map((theme) => {
              const colors: Readonly<Record<string, string>> = themes[theme].color;
              return <Code key={theme}>{colors[key]}</Code>;
            }),
          ],
        };
      })}
    />
  );
}

/** The raw palette (`palette.*`). Same in every theme; components should use semantic colours. */
export function PaletteColors() {
  // `palette.white` is a plain value; `palette.gray` etc. are shade scales.
  const values = new Map<string, string>();
  for (const [name, value] of Object.entries(tokens.palette)) {
    if (typeof value === 'string') {
      values.set(`palette.${name}`, value);
    } else {
      for (const [shade, hex] of Object.entries(value)) {
        values.set(`palette.${name}.${shade}`, hex);
      }
    }
  }

  return (
    <TokenTable
      caption="Palette (raw colours, same in every theme)"
      columns={['Swatch', 'Token', 'CSS variable', 'Value']}
      rows={tokenPaths([...values.keys()]).map((path) => ({
        key: path,
        cells: [
          <Swatch key="swatch" color={cssVar(path)} />,
          <Code key="path">{path}</Code>,
          <Code key="var">{cssVarName(path)}</Code>,
          <Code key="value">{values.get(path)}</Code>,
        ],
      }))}
    />
  );
}

/** Shadows (`shadow.*`). Theme-dependent: dark mode uses deeper shadows. */
export function Shadows() {
  const paths = tokenPaths(Object.keys(themes.light.shadow).map((key) => `shadow.${key}`));

  return (
    <TokenTable
      caption="Shadows (follow the active theme)"
      columns={['Preview', 'Token', 'CSS variable']}
      rows={paths.map((path) => ({
        key: path,
        cells: [
          <span
            key="preview"
            aria-hidden="true"
            style={{
              display: 'inline-block',
              width: cssVar('spacing.16'),
              height: cssVar('spacing.10'),
              borderRadius: cssVar('radius.md'),
              background: cssVar('color.surface'),
              boxShadow: cssVar(path),
            }}
          />,
          <Code key="path">{path}</Code>,
          <Code key="var">{cssVarName(path)}</Code>,
        ],
      }))}
    />
  );
}
