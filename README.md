# oneliner5-sameface

[![make.fun · u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/kshsbbsn/oneliner5-sameface/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/kshsbbsn/oneliner5-sameface/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

Entry for the make.fun bounty **One Formula, Same Face: A Reusable AI Image
Recipe** (slug: `u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631`),
repository `kshsbbsn/oneliner5-sameface`.

One reusable AI image formula that keeps the same face across scenes: a FACE
LOCK of checkable features (face shape, eye spacing, brows, nose, mouth, skin,
hairline), a STYLE+LIGHT LOCK pasted verbatim (medium, closed palette,
texture, key/rim direction, contrast, colour temperature), and a template
with four named slots — pose, wardrobe, camera, scene — each with a default.
The same named character, Maya, is shown in three scenes (studio portrait,
rainy café, dusk market ride), followed by a pass/fail quality checklist
(eye shape, hands, face drift, light direction, palette creep, texture) and
a reuse rule for swapping in a new character. The entry text is 974
characters, inside the bounty gate of 1–1000 characters.

## Run

```sh
node main.ts
```

This builds the entry text from its lock, template, scene, and checklist
sections, checks the character gate and required markers, writes
`/output/entry.txt`, and logs the text with its character count.
