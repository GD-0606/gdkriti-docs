import { cssVar, cssVarName, tokens } from '@gdkriti/tokens';

import { Code, TokenTable, tokenPaths } from './tokenHelpers';

const sample = 'GDkriti कृति — the quick brown fox';

/** Font families (`font.family.*`). */
export function FontFamilies() {
  const families: Readonly<Record<string, readonly string[]>> = tokens.font.family;
  const paths = tokenPaths(Object.keys(families).map((key) => `font.family.${key}`));

  return (
    <TokenTable
      caption="Font families"
      columns={['Token', 'CSS variable', 'Stack', 'Sample']}
      rows={paths.map((path) => ({
        key: path,
        cells: [
          <Code key="path">{path}</Code>,
          <Code key="var">{cssVarName(path)}</Code>,
          <Code key="value">{families[path.slice('font.family.'.length)]?.join(', ')}</Code>,
          <span key="sample" style={{ fontFamily: cssVar(path) }}>
            {sample}
          </span>,
        ],
      }))}
    />
  );
}

/** Font sizes (`font.size.*`). */
export function FontSizes() {
  const sizes: Readonly<Record<string, string>> = tokens.font.size;
  const paths = tokenPaths(Object.keys(sizes).map((key) => `font.size.${key}`));

  return (
    <TokenTable
      caption="Font sizes"
      columns={['Token', 'CSS variable', 'Value', 'Sample']}
      rows={paths.map((path) => ({
        key: path,
        cells: [
          <Code key="path">{path}</Code>,
          <Code key="var">{cssVarName(path)}</Code>,
          <Code key="value">{sizes[path.slice('font.size.'.length)]}</Code>,
          <span
            key="sample"
            style={{ fontSize: cssVar(path), lineHeight: cssVar('font.line-height.tight') }}
          >
            {sample}
          </span>,
        ],
      }))}
    />
  );
}

/** Font weights (`font.weight.*`). */
export function FontWeights() {
  const weights: Readonly<Record<string, number>> = tokens.font.weight;
  const paths = tokenPaths(Object.keys(weights).map((key) => `font.weight.${key}`));

  return (
    <TokenTable
      caption="Font weights"
      columns={['Token', 'CSS variable', 'Value', 'Sample']}
      rows={paths.map((path) => ({
        key: path,
        cells: [
          <Code key="path">{path}</Code>,
          <Code key="var">{cssVarName(path)}</Code>,
          <Code key="value">{weights[path.slice('font.weight.'.length)]}</Code>,
          <span key="sample" style={{ fontWeight: cssVar(path) }}>
            {sample}
          </span>,
        ],
      }))}
    />
  );
}

/** Line heights (`font.line-height.*`). */
export function LineHeights() {
  const lineHeights: Readonly<Record<string, number>> = tokens.font['line-height'];
  const paths = tokenPaths(Object.keys(lineHeights).map((key) => `font.line-height.${key}`));

  return (
    <TokenTable
      caption="Line heights"
      columns={['Token', 'CSS variable', 'Value', 'Sample']}
      rows={paths.map((path) => ({
        key: path,
        cells: [
          <Code key="path">{path}</Code>,
          <Code key="var">{cssVarName(path)}</Code>,
          <Code key="value">{lineHeights[path.slice('font.line-height.'.length)]}</Code>,
          <p
            key="sample"
            style={{
              margin: 0,
              maxWidth: '16rem',
              lineHeight: cssVar(path),
              background: cssVar('color.muted'),
            }}
          >
            {sample}. Two lines show the gap between them.
          </p>,
        ],
      }))}
    />
  );
}
