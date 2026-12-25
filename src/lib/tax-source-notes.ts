import type { CountryCode } from "@/lib/countries";

/** Official references checked for the country-page assumptions; each page states the model's scope and limits. */
export const taxSourceNotes: Record<CountryCode, { officialSource: string; dataChecked: string }> = {
  in: {
    officialSource: "Income Tax Department and Union Budget 2026 Tax Year 2026-27 rates; EPFO contribution guidance. The EPF amount is a model assumption, not an individual EPF determination.",
    dataChecked: "Official tax-year and rate references reviewed 25 December 2026; actual CTC components, EPF wages and eligibility are not determined by this calculator."
  },
  us: {
    officialSource: "IRS 2026 income-tax and standard-deduction guidance; IRS payroll-tax guidance; Social Security Administration 2026 wage base.",
    dataChecked: "Official federal references reviewed 25 December 2026. State input remains a user-entered flat estimate; state and local systems are not verified or reproduced."
  },
  uk: {
    officialSource: "GOV.UK 2026/27 income-tax rates, allowances and employee National Insurance thresholds.",
    dataChecked: "Official guidance reviewed 25 December 2026. The model is for England, Wales and Northern Ireland; Scotland, student loans and individual pension treatment are outside its scope."
  },
  ca: {
    officialSource: "CRA 2026 federal and provincial tax brackets, CPP/CPP2 and EI guidance; Ontario and Alberta official tax references.",
    dataChecked: "Official 2026 references reviewed 25 December 2026. Only Ontario and Alberta are supported; personal credits and deductions are simplified."
  },
  au: {
    officialSource: "ATO resident tax rates, LITO, Medicare levy threshold and super guarantee guidance.",
    dataChecked: "Checked 2 December 2026. The ATO low-income Medicare levy page still lists 2025-26 thresholds; these latest published values are used pending a 2026-27 update."
  },
  sg: {
    officialSource: "IRAS YA 2026 resident rates and relief guidance; CPF Board and IRAS CPF wage-ceiling references.",
    dataChecked: "Official references reviewed 25 December 2026. The existing YA 2026 model's annual CPF cap and fixed S$1,000 Earned Income Relief do not represent all 2025 wage-ceiling or age-specific relief cases."
  },
  ae: {
    officialSource: "UAE Government individual income-tax guidance; GPSSA and Abu Dhabi Pension Fund guidance on pension coverage and contributions.",
    dataChecked: "Official sources reviewed 25 December 2026. They confirm no individual income tax and describe scheme-specific pension rules; they do not validate this calculator’s user-entered pension percentage as an individual statutory contribution."
  },
  ie: {
    officialSource: "Revenue Commissioners 2026 income-tax bands, credits and USC rates; Department of Social Protection 2026 PRSI rate guidance.",
    dataChecked: "Official 2026 references reviewed 25 December 2026. The model applies 4.35% PRSI to annual salary and does not model the mid-year rate transition or qualifying weekly PRSI credits."
  }
};
