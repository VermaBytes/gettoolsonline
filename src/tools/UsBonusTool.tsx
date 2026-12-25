"use client";

import { useMemo, useState } from "react";
import {
  BONUS_TAX_YEAR,
  calculateBonusFromPercentage,
  calculateBonusWithholding
} from "@/lib/bonus-calculator";

type Mode = "percentage" | "custom";
const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
const parse = (value: string) => value.trim() === "" ? 0 : Number(value);
const safe = (value: number) => Number.isFinite(value) ? Math.max(0, value) : 0;

export function UsBonusTool() {
  const [mode, setMode] = useState<Mode>("percentage");
  const [salary, setSalary] = useState("60000");
  const [percentage, setPercentage] = useState("10");
  const [customBonus, setCustomBonus] = useState("6000");
  const [regularWages, setRegularWages] = useState("0");
  const [priorSupplemental, setPriorSupplemental] = useState("0");
  const [stateRate, setStateRate] = useState("0");
  const [includeAdditionalMedicare, setIncludeAdditionalMedicare] = useState(true);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const activeValues = mode === "percentage" ? [parse(salary), parse(percentage)] : [parse(customBonus)];
  const values = [...activeValues, parse(regularWages), parse(priorSupplemental), parse(stateRate)];
  const invalid = values.some((x) => !Number.isFinite(x) || x < 0)
    || mode === "percentage" && Number.isFinite(parse(percentage)) && parse(percentage) > 10000
    || Number.isFinite(parse(stateRate)) && parse(stateRate) > 100;
  const grossBonus = safe(mode === "percentage"
    ? calculateBonusFromPercentage(safe(parse(salary)), safe(parse(percentage)))
    : parse(customBonus));
  const tooLarge = grossBonus > 1_000_000_000 || values.some((x) => x > 1_000_000_000);
  const regular = safe(parse(regularWages));
  const priorSupp = safe(parse(priorSupplemental));
  const canCalculate = !invalid && !tooLarge;

  const result = useMemo(() => {
    return calculateBonusWithholding({
      grossBonus: canCalculate ? grossBonus : 0,
      regularWages: canCalculate ? regular : 0,
      priorSupplementalWages: canCalculate ? priorSupp : 0,
      stateLocalRate: canCalculate ? safe(parse(stateRate)) : 0,
      includeAdditionalMedicare: canCalculate && includeAdditionalMedicare
    });
  }, [canCalculate, grossBonus, regular, priorSupp, stateRate, includeAdditionalMedicare]);

  const setNumeric = (setter: (v: string) => void) => (event: React.ChangeEvent<HTMLInputElement>) => setter(event.target.value);
  const copyResults = async () => {
    if (!canCalculate) return;
    const summary = `GetToolix US Bonus Calculator (${BONUS_TAX_YEAR})\nGross bonus: ${money(grossBonus)}\nFederal withholding: ${money(result.federal)}\nSocial Security: ${money(result.socialSecurity)}\nMedicare: ${money(result.medicare)}\nAdditional Medicare: ${money(result.additionalMedicare)}\nState/local estimate: ${money(result.stateLocal)}\nTotal estimated withholding: ${money(result.total)}\nEstimated take-home: ${money(result.takeHome)}\nEstimate only; withholding may differ from final tax liability.`;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard access is unavailable.");
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };
  const reset = () => {
    setMode("percentage");
    setSalary("60000");
    setPercentage("10");
    setCustomBonus("6000");
    setRegularWages("0");
    setPriorSupplemental("0");
    setStateRate("0");
    setIncludeAdditionalMedicare(true);
    setCopied(false);
    setCopyError(false);
  };
  const field = (id: string, label: string, value: string, setter: (v: string) => void, hint?: string, max = "1000000000") => <div className="bonus-field" key={id}><label htmlFor={id}>{label}</label><input id={id} type="number" min="0" max={max} step="any" inputMode="decimal" value={value} onChange={setNumeric(setter)} aria-describedby={hint ? `${id}-hint` : undefined}/>{hint && <small id={`${id}-hint`}>{hint}</small>}</div>;

  return <>
    <section className="bonus-calculator" aria-label="Bonus calculator">
      <div className="bonus-input-card">
        <span className="bonus-kicker">CALCULATOR · US ESTIMATE · {BONUS_TAX_YEAR}</span>
        <h2>Calculate your bonus</h2>
        <p className="bonus-muted">Your entries stay in this browser. Choose how to find your gross bonus.</p>
        <div className="bonus-mode" role="group" aria-label="Bonus calculation method">
          <button type="button" className={mode === "percentage" ? "selected" : ""} aria-pressed={mode === "percentage"} onClick={() => setMode("percentage")}>Salary percentage</button>
          <button type="button" className={mode === "custom" ? "selected" : ""} aria-pressed={mode === "custom"} onClick={() => setMode("custom")}>Custom amount</button>
        </div>
        {mode === "percentage" ? <>{field("bonus-salary", "Annual salary before bonus (USD)", salary, setSalary)}{field("bonus-percent", "Bonus percentage (%)", percentage, setPercentage, undefined, "10000")}</> : field("bonus-custom", "Custom gross bonus amount (USD)", customBonus, setCustomBonus)}
        <hr/>
        <h3>Estimate US withholding</h3>
        {field("bonus-regular-wages", "Regular wages already earned from this employer (USD)", regularWages, setRegularWages, "Enter year-to-date non-supplemental wages from this employer; enter prior supplemental wages below.")}
        {field("bonus-prior-supplemental", "Prior supplemental wages from this employer (USD)", priorSupplemental, setPriorSupplemental, "Include earlier bonuses and other supplemental wages for this employer; used for the $1 million federal and payroll tax thresholds.")}
        {field("bonus-state-rate", "Optional estimated state/local withholding (%)", stateRate, setStateRate, "Enter your own rate. Default is 0%; this is not state-specific guidance.", "100")}
        <details className="bonus-advanced"><summary>Advanced withholding options</summary><label className="bonus-check"><input type="checkbox" checked={includeAdditionalMedicare} onChange={(e) => setIncludeAdditionalMedicare(e.target.checked)}/> Estimate Additional Medicare withholding</label><p>An employer generally begins withholding 0.9% Additional Medicare Tax after it pays an employee more than $200,000 in Medicare wages during the year. Your final filing threshold can depend on filing status.</p></details>
        {invalid && <p className="bonus-error" role="alert">Enter valid amounts of zero or more. Bonus percentage must be at most 10,000% and state/local rate at most 100%.</p>}
        {tooLarge && !invalid && <p className="bonus-error" role="alert">Please use amounts up to $1 billion for this estimate.</p>}
      </div>
      <section className="bonus-results" aria-live="polite" aria-label="Estimated bonus results">
        <span className="bonus-kicker">YOUR ESTIMATE</span>
        <p className="bonus-net-label">Estimated take-home bonus</p>
        <strong className="bonus-net">{money(canCalculate ? result.takeHome : 0)}</strong>
        <div className="bonus-gross">Gross bonus <b>{money(canCalculate ? grossBonus : 0)}</b></div>
        <div className="bonus-breakdown">
          <div><span>Federal income tax withholding</span><b>{money(result.federal)}</b></div>
          <div><span>Social Security</span><b>{money(result.socialSecurity)}</b></div>
          <div><span>Medicare</span><b>{money(result.medicare)}</b></div>
          {result.additionalMedicare > 0 && <div><span>Additional Medicare</span><b>{money(result.additionalMedicare)}</b></div>}
          {canCalculate && safe(parse(stateRate)) > 0 && <div><span>Estimated state/local withholding</span><b>{money(result.stateLocal)}</b></div>}
          <div className="bonus-total"><span>Total estimated withholding</span><b>{money(result.total)}</b></div>
        </div>
        {canCalculate && result.total > grossBonus && grossBonus > 0 && <p className="bonus-error" role="status">Estimated withholding is higher than this bonus. Take-home is shown as $0; review your entries and payroll situation.</p>}
        <div className="bonus-actions">
          <button className="bonus-reset" type="button" onClick={reset}>Reset</button>
          <button className="bonus-copy" type="button" onClick={copyResults} disabled={!canCalculate}>{copied ? "Copied results" : "Copy results"}</button>
        </div>
        {copyError && <p className="bonus-error" role="status">Could not copy results. Check clipboard permissions or copy the values manually.</p>}
        <p className="bonus-disclaimer">A simplified percentage-method estimate. Employers may use other permitted methods, including the aggregate method. Withholding is a prepayment and does not determine your final tax.</p>
      </section>
    </section>
    <style jsx>{`
      .bonus-calculator{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,.9fr);gap:18px;align-items:start;margin:18px 0 34px;color:#17233a}
      .bonus-input-card,.bonus-results{padding:22px;border:1px solid #e6eaf2;border-radius:15px;background:#fff;box-shadow:0 3px 15px #0f1f3d0c}
      .bonus-results{position:sticky;top:82px;background:linear-gradient(145deg,#f7f9ff,#fff 56%)}
      .bonus-kicker{color:#2f5bea;font-size:10px;font-weight:800;letter-spacing:1.1px}
      h2{margin:5px 0;color:#0f1f3d;font:800 22px Manrope,system-ui,sans-serif}.bonus-input-card h3{margin:14px 0 9px;color:#0f1f3d;font-size:16px}
      .bonus-muted{margin:0 0 14px;color:#667085;font-size:13px}.bonus-mode{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:0 0 14px;padding:4px;border-radius:10px;background:#f4f6fb}
      .bonus-mode button{min-height:40px;border:0;border-radius:8px;background:transparent;color:#475467;font-weight:700;cursor:pointer}.bonus-mode button.selected{background:#fff;color:#2f5bea;box-shadow:0 1px 5px #0f1f3d1c}
      .bonus-field{display:grid;gap:5px;margin:0 0 12px}.bonus-field label{color:#344054;font-size:13px;font-weight:700}.bonus-field input{width:100%;height:42px;padding:0 11px;border:1px solid #d0d5dd;border-radius:8px;background:#fff;color:#17233a;font:inherit}.bonus-field input:focus,.bonus-mode button:focus-visible,.bonus-copy:focus-visible{outline:3px solid #2f5bea55;outline-offset:2px;border-color:#2f5bea}.bonus-field small{color:#667085;font-size:11px;line-height:1.45}
      hr{margin:16px 0;border:0;border-top:1px solid #e6eaf2}.bonus-advanced{margin:5px 0 10px;padding:11px 12px;border:1px solid #e6eaf2;border-radius:9px}.bonus-advanced summary{color:#344054;font-size:13px;font-weight:700;cursor:pointer}.bonus-advanced p{margin:8px 0 0;color:#667085;font-size:12px}.bonus-check{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px;font-weight:600}.bonus-check input{accent-color:#2f5bea}
      .bonus-net-label{margin:15px 0 0;color:#475467;font-size:13px;font-weight:700}.bonus-net{display:block;margin:0 0 12px;color:#0f1f3d;font:800 clamp(32px,5vw,43px)/1.2 Manrope,system-ui,sans-serif;letter-spacing:-1.4px;overflow-wrap:anywhere}.bonus-gross{display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-top:1px solid #e6eaf2;border-bottom:1px solid #e6eaf2;color:#475467;font-size:14px}.bonus-gross b{color:#0f1f3d}.bonus-breakdown{display:grid;gap:0}.bonus-breakdown div{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #edf0f5;font-size:13px}.bonus-breakdown span{color:#475467}.bonus-breakdown b{white-space:nowrap;color:#17233a}.bonus-breakdown .bonus-total{border:0;color:#0f1f3d;font-weight:800}.bonus-total span,.bonus-total b{color:#0f1f3d}.bonus-actions{display:grid;grid-template-columns:1fr 1.5fr;gap:8px;margin-top:12px}.bonus-reset,.bonus-copy{min-height:43px;border:1px solid #d0d5dd;border-radius:9px;background:#fff;color:#344054;font-weight:800;cursor:pointer}.bonus-reset:hover{background:#f4f6fb}.bonus-copy{margin:0;border:0;background:#2f5bea;color:white}.bonus-copy:hover:not(:disabled){background:#244bd0}.bonus-copy:disabled{cursor:not-allowed;opacity:.55}.bonus-reset:focus-visible,.bonus-copy:focus-visible{outline:3px solid #2f5bea55;outline-offset:2px}.bonus-disclaimer{margin:11px 0 0;color:#667085;font-size:11.5px;line-height:1.6}.bonus-error{margin:10px 0 0;color:#b42318;font-size:12px;font-weight:700}
      @media(max-width:820px){.bonus-calculator{grid-template-columns:1fr}.bonus-results{position:static}}
      @media(max-width:520px){.bonus-input-card,.bonus-results{padding:16px}.bonus-breakdown div{font-size:12px}}
    `}</style>
  </>;
}
