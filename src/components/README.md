# Components

Four Magic UI components, MIT licensed (`LICENSES/magicui.txt`), copied from ui-gallery (`D:\PersonalProjects\ui-gallery`, commit 14d0792), which holds them as Magic UI wrote them at upstream commit [43c0915](https://github.com/magicuidesign/magicui/tree/43c0915a4e319e1eb037c55f7714f488c9ad238d/apps/www/registry/magicui).

| File | Upstream | Used for |
|---|---|---|
| `retro-grid/retro-grid.tsx` | `apps/www/registry/magicui/retro-grid.tsx` | The grid behind the hero |
| `number-ticker/number-ticker.tsx` | `apps/www/registry/magicui/number-ticker.tsx` | The stats row |
| `border-beam/border-beam.tsx` | `apps/www/registry/magicui/border-beam.tsx` | The beam on each featured card |
| `magic-card/magic-card.tsx` | `apps/www/registry/magicui/magic-card.tsx` | The spotlight on every card |

`src/lib/utils.ts` is the `cn` helper the four import as `@/lib/utils`, copied from ui-gallery's `src/lib/utils.ts` (shadcn's helper, the one Magic UI's registry uses).

## Changes to the copied files

None. Every file above has the same content as its ui-gallery copy (`src/lib/utils.ts` is committed with LF line endings, as `.gitattributes` makes every text file here); the `@/lib/utils` import already matches this repository's layout. Colours and behaviour are set from the site's own code through props and wrappers:

- Retro Grid: `lightLineColor` and `darkLineColor` amber, `opacity` 0.3. A wrapper in `src/site/App.tsx` masks it to fade out downwards, which also hides the component's own fade to black against the ink page. Under reduced motion the component draws one still frame by itself.
- Number Ticker: `className` sets amber text (both the plain and `dark:` colour, since the component sets both), and `style` reserves the final value's width in `ch`. Under reduced motion `src/site/App.tsx` renders the final number in a plain span instead of the ticker.
- Border Beam: `colorFrom` amber, `colorTo` amber at 20 percent, `size` 90, `duration` 10, `delay` staggered per card. The card link around it clips its overflow, since the travelling square rides half outside the card and widened the page at 390 px. Under reduced motion it is not rendered.
- Magic Card: gradient mode with `gradientColor` amber at `gradientOpacity` 0.07 and an amber border glow (`gradientFrom`, `gradientTo`). The card colour comes from overriding `--color-background` with the panel colour on the card. Under reduced motion `gradientOpacity` is 0 and both border colours are the hairline colour, so the card has no spotlight or glow.

Magic Card imports `useTheme` from `next-themes`, which is therefore a dependency; with no provider it returns its default context, and the component uses the theme only in its orb mode, which this site does not use.

ESLint skips this directory, since these files stay as their authors wrote them.
