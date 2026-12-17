// One dash rule, imported by the generator and the claims checker, so the two
// cannot disagree about what a documented sentence looks like on screen. The
// owner's rule is that no hyphen, en dash, em dash, minus sign or middot
// reaches a frame or a caption, so a scoreline written "1-0" in the record has
// to be spelled out rather than silently stripped to "10".
export const SCORE = { "1-0": "one nil", "3-1": "three one", "2-1": "two one", "1-1": "one all" };
export const noDash = (s) => {
  let t = String(s);
  for (const [k, v] of Object.entries(SCORE)) t = t.split(k).join(v);
  return t
    .replace(/forty-nine/gi, "forty nine")
    .replace(/\s+[-\u2010-\u2015\u2212]+\s+/g, ", ")
    .replace(/[\u2010-\u2015\u2212]/g, " ")
    .replace(/\u00B7/g, " ")
    .replace(/(\w)-(\w)/g, "$1 $2")
    .replace(/\s{2,}/g, " ")
    .trim();
};
