# Proximity (Gestalt Grouping)

## What it is

Proximity is the principle that elements close to each other are perceived as related, while elements far apart are perceived as separate. It is the primary tool for grouping and separation — more powerful than borders, backgrounds, or color.

## The grouping rule

**The gap between groups must be larger than the gap inside a group.**

If items within a card have 8px spacing between them, the gap to the next card must be at least 24px. The eye groups on relative distance, not absolute values.

```
✓ Correct grouping:
  [Item A]  8px  [Item B]  8px  [Item C]
            32px
  [Item D]  8px  [Item E]  8px  [Item F]

✗ Broken grouping:
  [Item A]  16px  [Item B]  16px  [Item C]
            16px
  [Item D]  16px  [Item E]  16px  [Item F]
  (All items read as one group — the gap is uniform)
```

## Proximity vs. borders

Borders are a crutch for broken proximity. If you need a border to show that elements are grouped, the spacing is wrong. Fix the spacing first. Borders are for:
- Dense data surfaces where space is constrained
- Legal/required boundaries (form fields, interactive regions)
- Deliberate style choices (brutalist borders as aesthetic)

## Proximity and hierarchy

Proximity creates hierarchy *between* groups. When three items are tightly grouped and far from everything else, that group becomes a visual unit. The hierarchy then operates at the group level: which group is most important, which is secondary.

## Common failures

- **Uniform gutters** — Equal spacing everywhere flattens all grouping. Vary your gaps.
- **Orphaned elements** — A label far from its input, a caption far from its image. Pull them together.
- **Too many groups** — More than 5-7 groups per viewport creates visual noise. Merge or nest.
- **Margin collapse confusion** — Collapsing margins can make elements appear closer than specified. Measure rendered gaps, not declared ones.
