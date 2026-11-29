import { cssVar, cssVarName, tokens } from '@gdkriti/tokens';

import { Code, TokenTable, tokenPaths } from './tokenHelpers';

/** Spacing scale (`spacing.*`) with a bar drawn at each size. */
export function SpacingScale() {
  const spacing: Readonly<Record<string, string>> = tokens.spacing;
  const paths = tokenPaths(Object.keys(spacing).map((key) => `spacing.${key}`));

  return (
    <TokenTable
      caption="Spacing"
      columns={['Token', 'CSS variable', 'Value', 'Preview']}
      rows={paths.map((path) => ({
        key: path,
        cells: [
          <Code key="path">{path}</Code>,
          <Code key="var">{cssVarName(path)}</Code>,
          <Code key="value">{spacing[path.slice('spacing.'.length)]}</Code>,
          <span
            key="bar"
            aria-hidden="true"
            style={{
              display: 'inline-block',
              width: cssVar(path),
              height: cssVar('spacing.4'),
              background: cssVar('color.primary'),
              borderRadius: cssVar('radius.sm'),
            }}
          />,
        ],
      }))}
    />
  );
}

/** Border radius scale (`radius.*`). */
export function RadiusScale() {
  const radius: Readonly<Record<string, string>> = tokens.radius;
  const paths = tokenPaths(Object.keys(radius).map((key) => `radius.${key}`));

  return (
    <TokenTable
      caption="Radius"
      columns={['Token', 'CSS variable', 'Value', 'Preview']}
      rows={paths.map((path) => ({
        key: path,
        cells: [
          <Code key="path">{path}</Code>,
          <Code key="var">{cssVarName(path)}</Code>,
          <Code key="value">{radius[path.slice('radius.'.length)]}</Code>,
          <span
            key="box"
            aria-hidden="true"
            style={{
              display: 'inline-block',
              width: cssVar('spacing.12'),
              height: cssVar('spacing.12'),
              borderRadius: cssVar(path),
              border: `2px solid ${cssVar('color.primary')}`,
              background: cssVar('color.muted'),
            }}
          />,
        ],
      }))}
    />
  );
}
