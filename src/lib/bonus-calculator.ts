export const BONUS_TAX_YEAR = 2026;
export const FEDERAL_SUPPLEMENTAL_THRESHOLD = 1_000_000;
export const FEDERAL_SUPPLEMENTAL_RATE = 0.22;
export const FEDERAL_SUPPLEMENTAL_EXCESS_RATE = 0.37;
export const SOCIAL_SECURITY_WAGE_BASE = 184_500;
export const SOCIAL_SECURITY_RATE = 0.062;
export const MEDICARE_RATE = 0.0145;
export const ADDITIONAL_MEDICARE_WITHHOLDING_THRESHOLD = 200_000;
export const ADDITIONAL_MEDICARE_RATE = 0.009;

export type BonusWithholdingInputs = {
  grossBonus: number;
  regularWages: number;
  priorSupplementalWages: number;
  stateLocalRate: number;
  includeAdditionalMedicare: boolean;
};

export type BonusWithholdingEstimate = {
  portion22: number;
  portion37: number;
  federal: number;
  socialSecurity: number;
  medicare: number;
  additionalMedicare: number;
  stateLocal: number;
  total: number;
  takeHome: number;
};

function assertValidAmount(name: string, value: number) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name} must be a finite, non-negative number.`);
  }
}

export function calculateBonusFromPercentage(annualSalary: number, bonusPercentage: number) {
  assertValidAmount("Annual salary", annualSalary);
  assertValidAmount("Bonus percentage", bonusPercentage);
  return annualSalary * bonusPercentage / 100;
}

export function calculateBonusWithholding({
  grossBonus,
  regularWages,
  priorSupplementalWages,
  stateLocalRate,
  includeAdditionalMedicare
}: BonusWithholdingInputs): BonusWithholdingEstimate {
  assertValidAmount("Gross bonus", grossBonus);
  assertValidAmount("Regular wages", regularWages);
  assertValidAmount("Prior supplemental wages", priorSupplementalWages);
  assertValidAmount("State/local withholding rate", stateLocalRate);
  if (stateLocalRate > 100) {
    throw new RangeError("State/local withholding rate cannot exceed 100%.");
  }

  const portion22 = Math.min(
    grossBonus,
    Math.max(0, FEDERAL_SUPPLEMENTAL_THRESHOLD - priorSupplementalWages)
  );
  const portion37 = Math.max(0, grossBonus - portion22);
  const federal = portion22 * FEDERAL_SUPPLEMENTAL_RATE + portion37 * FEDERAL_SUPPLEMENTAL_EXCESS_RATE;
  const socialSecurity = Math.min(
    grossBonus,
    Math.max(0, SOCIAL_SECURITY_WAGE_BASE - regularWages - priorSupplementalWages)
  ) * SOCIAL_SECURITY_RATE;
  const medicare = grossBonus * MEDICARE_RATE;
  const additionalMedicare = includeAdditionalMedicare
    ? Math.min(
      grossBonus,
      Math.max(0, regularWages + priorSupplementalWages + grossBonus - ADDITIONAL_MEDICARE_WITHHOLDING_THRESHOLD)
    ) * ADDITIONAL_MEDICARE_RATE
    : 0;
  const stateLocal = grossBonus * stateLocalRate / 100;
  const total = federal + socialSecurity + medicare + additionalMedicare + stateLocal;

  return {
    portion22,
    portion37,
    federal,
    socialSecurity,
    medicare,
    additionalMedicare,
    stateLocal,
    total,
    takeHome: Math.max(0, grossBonus - total)
  };
}
