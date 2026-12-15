// One Formula, Same Face — a reusable AI image recipe that locks one face,
// one style, and one lighting setup across any scene.
//
// Craft notes:
// - Two locks, pasted verbatim, do the consistency work. FACE LOCK names only
//   checkable features (oval face, wide-set almond eyes, straight thick brows,
//   straight nose, full lower lip, medium-brown skin with a left-cheek mole,
//   centre-part black hair, high hairline) so drift is visible at a glance,
//   not a matter of taste. STYLE+LIGHT LOCK pins medium (matte gouache),
//   a closed four-colour palette, dry-brush grain, key upper-left at 45°,
//   coral rim right, soft contrast, and 3200K warmth — every variable that
//   usually wanders between generations, frozen in one repeatable string.
// - The TEMPLATE separates what may change from what may not: four named
//   slots (POSE / WARDROBE / CAMERA / SCENE), each with a working default,
//   so a new image is a slot edit, never a lock edit.
// - MAYA×3 proves it: the same named character in a studio portrait, a rainy
//   café, and a dusk market ride — wardrobe, pose, and scene all change,
//   locks do not.
// - CHECK is runnable, not vibes: seven yes/no questions (eye shape/spacing,
//   mole/brows, five unfused fingers, light direction, palette creep,
//   matte texture, jaw/nose/lip drift vs scene 1); any FAIL rejects the image.
// - REUSE: a different character means rewriting FACE LOCK once; style,
//   light, template, and checklist carry over untouched.
// - Gate: /output/entry.txt must be 1–1000 characters; this entry targets
//   850–980 so every section survives without padding.

import { mkdirSync, writeFileSync } from "node:fs";

const faceLock =
  "FACE LOCK (never edit): Maya—oval face, soft jaw; wide-set almond brown eyes; " +
  "straight thick brows; straight nose; full lower lip; medium-brown skin, " +
  "mole left cheek; centre-part black hair, high hairline.";

const styleLightLock =
  "STYLE+LIGHT LOCK (verbatim always): matte gouache, teal/ochre/cream/coral " +
  "only, dry-brush grain, key upper-left 45°, coral rim right, soft contrast, 3200K.";

const template =
  "TEMPLATE: FACE+STYLE+LIGHT locks + [POSE=stand, chin up, hands] " +
  "[WARDROBE=ochre coat] [CAMERA=waist-up, 50mm, eye-level] " +
  "[SCENE=cream studio]; edit slots only.";

const scenes =
  "MAYA×3: 1 studio portrait, ochre coat, teal backdrop. 2 rainy café, coral " +
  "scarf, cup in both hands. 3 cycling, teal market, dusk, cream helmet, " +
  "3/4 view. Same locks all 3.";

const checklist =
  "CHECK—reject any FAIL: almond wide-set eyes? mole/brows intact? 5 unfused " +
  "fingers/hand? key upper-left, rim right? palette creep (blue/purple)? " +
  "matte grain, not glossy 3D? jaw/nose/lip drift vs 1?";

const reuse =
  "REUSE: new character—rewrite FACE LOCK once; keep rest. Slots change, locks travel.";

const entry = [faceLock, styleLightLock, template, scenes, checklist, reuse].join("\n");

const chars = entry.length;
if (chars < 1 || chars > 1000) {
  throw new Error(`Character gate failed: ${chars} chars (must be 1-1000)`);
}
for (const marker of ["FACE LOCK", "STYLE+LIGHT LOCK", "[POSE=", "[WARDROBE=", "[CAMERA=", "[SCENE=", "MAYA×3", "CHECK", "FAIL", "REUSE"]) {
  if (!entry.includes(marker)) {
    throw new Error(`Missing required marker: ${marker}`);
  }
}

// Guard revision: hold the 850–980 target band (not just the 1–1000 gate),
// prove all three numbered scenes survived, every slot carries a default
// after "=", and the checklist stays runnable with at least seven questions.
if (chars < 850 || chars > 980) {
  throw new Error(`Target band failed: ${chars} chars (must be 850-980)`);
}
for (const scene of ["1 studio", "2 rainy", "3 cycling"]) {
  if (!scenes.includes(scene)) {
    throw new Error(`Missing scene: ${scene}`);
  }
}
const slots = template.match(/\[[A-Z]+=[^\]]+\]/g) ?? [];
if (slots.length !== 4) {
  throw new Error(`Slot guard failed: ${slots.length} defaulted slots (must be 4)`);
}
const questions = (checklist.match(/\?/g) ?? []).length;
if (questions < 7) {
  throw new Error(`Checklist guard failed: ${questions} questions (must be >= 7)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

console.log(entry);
console.log(`\n---\nchars: ${chars}/1000`);
