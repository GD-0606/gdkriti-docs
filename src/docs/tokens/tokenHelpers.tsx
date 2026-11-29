import { cssVar, cssVarNames, type TokenPath } from '@gdkriti/tokens';
import type { CSSProperties, ReactNode } from 'react';

/** True when `path` is a real token path, e.g. `'color.primary'`. Lets us build paths from keys without casts. */
export function isTokenPath(path: string): path is TokenPath {
  return Object.hasOwn(cssVarNames, path);
}

/** Every path in `paths` that is a real token, typed as {@link TokenPath}. */
export function tokenPaths(paths: readonly string[]): TokenPath[] {
  return paths.filter(isTokenPath);
}

const cellStyle: CSSProperties = {
  padding: `${cssVar('spacing.2')} ${cssVar('spacing.3')}`,
  borderBottom: `1px solid ${cssVar('color.border')}`,
  textAlign: 'left',
  verticalAlign: 'middle',
};

/** Props for {@link TokenTable}. */
export interface TokenTableProps {
  /** Visible table caption, also its accessible name. */
  caption: string;
  /** Column headings. */
  columns: readonly string[];
  /** One row per token, keyed by token path. */
  rows: readonly { key: string; cells: readonly ReactNode[] }[];
}

/**
 * A themed table for token listings. Painted with semantic tokens, so it follows
 * the light/dark switcher even on MDX docs pages.
 */
export function TokenTable({ caption, columns, rows }: TokenTableProps) {
  return (
    <div
      style={{
        background: cssVar('color.background'),
        color: cssVar('color.foreground'),
        border: `1px solid ${cssVar('color.border')}`,
        borderRadius: cssVar('radius.lg'),
        padding: cssVar('spacing.4'),
        marginBlock: cssVar('spacing.4'),
        overflowX: 'auto',
      }}
    >
      <table
        style={{ width: '100%', borderCollapse: 'collapse', fontSize: cssVar('font.size.sm') }}
      >
        <caption
          style={{
            textAlign: 'left',
            fontWeight: cssVar('font.weight.semibold'),
            paddingBottom: cssVar('spacing.2'),
          }}
        >
          {caption}
        </caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                style={{ ...cellStyle, color: cssVar('color.muted-foreground') }}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ key, cells }) => (
            <tr key={key}>
              {cells.map((cell, index) => (
                <td key={`${key}-${String(index)}`} style={cellStyle}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Monospace text for token paths, CSS variable names and values. */
export function Code({ children }: { children: ReactNode }) {
  return (
    <code style={{ fontFamily: cssVar('font.family.mono'), fontSize: cssVar('font.size.xs') }}>
      {children}
    </code>
  );
}

/** A square colour sample. Decorative: the table row already names the colour. */
export function Swatch({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-block',
        width: cssVar('spacing.10'),
        height: cssVar('spacing.10'),
        borderRadius: cssVar('radius.md'),
        border: `1px solid ${cssVar('color.border')}`,
        background: color,
      }}
    />
  );
}
