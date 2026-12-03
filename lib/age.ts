// "How old is your kid?" Pure, no imports: scripts/check-age.mjs runs it directly.
export const AGE_MIN = 1, AGE_MAX = 13; // 13 means 13 and up
export type Aged = { minAge: number; maxAge: number };
/** Right on target: the toy starts at this age or up to two years earlier, and is not outgrown. */
export const onTarget = (t: Aged, age: number) => t.minAge >= age - 2 && t.minAge <= age && age <= t.maxAge;
/** Also works: the age fits the toy's range but it is aimed younger. Never overlaps onTarget. */
export const alsoWorks = (t: Aged, age: number) => t.minAge < age - 2 && age <= t.maxAge;
export function byAge<T extends Aged>(list: T[], age: number): { target: T[]; also: T[] } {
  return { target: list.filter(t => onTarget(t, age)), also: list.filter(t => alsoWorks(t, age)) };
}
export const ageList = Array.from({ length: AGE_MAX - AGE_MIN + 1 }, (_, i) => AGE_MIN + i);
export const ageName = (a: number) => (a >= AGE_MAX ? "13+" : String(a));
/** The ages a toy is right on target for, e.g. a 4–10 toy: 4, 5, 6. */
export const targetAges = (t: Aged) => ageList.filter(a => onTarget(t, a));
