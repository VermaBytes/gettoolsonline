import type { CountryCode } from "@/lib/countries";

/** Source attribution still needs editorial verification before the figures are treated as current guidance. */
export const taxSourceNotes: Record<CountryCode, { officialSource: string; dataChecked: string }> = {
  in: { officialSource: "Official tax and EPFO references have not yet been independently verified.", dataChecked: "Not independently verified." },
  us: { officialSource: "Official IRS and Social Security references have not yet been independently verified.", dataChecked: "Not independently verified." },
  uk: { officialSource: "Official GOV.UK tax and National Insurance references have not yet been independently verified.", dataChecked: "Not independently verified." },
  ca: { officialSource: "Official CRA and provincial references have not yet been independently verified.", dataChecked: "Not independently verified." },
  au: {
    officialSource: "ATO resident tax rates, LITO, Medicare levy threshold and super guarantee guidance.",
    dataChecked: "Checked 2 December 2026. The ATO low-income Medicare levy page still lists 2025-26 thresholds; these latest published values are used pending a 2026-27 update."
  },
  sg: { officialSource: "Official IRAS and CPF Board references have not yet been independently verified.", dataChecked: "Not independently verified." },
  ae: { officialSource: "Applicable official UAE references have not yet been independently verified.", dataChecked: "Not independently verified." },
  ie: { officialSource: "Official Revenue and PRSI references have not yet been independently verified.", dataChecked: "Not independently verified." }
};
