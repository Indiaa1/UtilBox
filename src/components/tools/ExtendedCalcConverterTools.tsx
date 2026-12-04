import React, { useState, useMemo } from 'react';
import { WorkspaceToolbar } from '../ui/ToolActionToolbar';

// ==================== GROUP E: FINANCE, BUSINESS & EVERYDAY CALCULATORS (56-67) ====================

export const FinancialDecisionWorkspace: React.FC<{
  mode:
    | 'fd-calculator'
    | 'rd-maturity-calculator'
    | 'cagr-calculator'
    | 'break-even-calculator'
    | 'salary-hike-calculator'
    | 'inflation-calculator'
    | 'inflation-adjusted-return-calculator'
    | 'roi-calculator'
    | 'tip-calculator'
    | 'bmi-calculator'
    | 'calorie-bmr-calculator'
    | 'fuel-cost-calculator';
}> = ({ mode }) => {
  const [valA, setValA] = useState<number>(() => {
    switch (mode) {
      case 'fd-calculator':
        return 200000;
      case 'rd-maturity-calculator':
        return 10000;
      case 'cagr-calculator':
        return 100000;
      case 'break-even-calculator':
        return 50000;
      case 'salary-hike-calculator':
        return 800000;
      case 'inflation-calculator':
        return 100000;
      case 'inflation-adjusted-return-calculator':
        return 12;
      case 'roi-calculator':
        return 50000;
      case 'tip-calculator':
        return 2400;
      case 'bmi-calculator':
        return 70;
      case 'calorie-bmr-calculator':
        return 70;
      case 'fuel-cost-calculator':
        return 350;
    }
  });

  const [valB, setValB] = useState<number>(() => {
    switch (mode) {
      case 'fd-calculator':
        return 7.25;
      case 'rd-maturity-calculator':
        return 7.0;
      case 'cagr-calculator':
        return 245000;
      case 'break-even-calculator':
        return 120;
      case 'salary-hike-calculator':
        return 18;
      case 'inflation-calculator':
        return 6.0;
      case 'inflation-adjusted-return-calculator':
        return 6.0;
      case 'roi-calculator':
        return 78500;
      case 'tip-calculator':
        return 10;
      case 'bmi-calculator':
        return 175;
      case 'calorie-bmr-calculator':
        return 175;
      case 'fuel-cost-calculator':
        return 18;
    }
  });

  const [valC, setValC] = useState<number>(() => {
    switch (mode) {
      case 'fd-calculator':
        return 5;
      case 'rd-maturity-calculator':
        return 36;
      case 'cagr-calculator':
        return 5;
      case 'break-even-calculator':
        return 220;
      case 'salary-hike-calculator':
        return 12;
      case 'inflation-calculator':
        return 10;
      case 'inflation-adjusted-return-calculator':
        return 10;
      case 'roi-calculator':
        return 2;
      case 'tip-calculator':
        return 4;
      case 'bmi-calculator':
        return 28;
      case 'calorie-bmr-calculator':
        return 28;
      case 'fuel-cost-calculator':
        return 102;
    }
  });

  const config = useMemo(() => {
    switch (mode) {
      case 'fd-calculator': {
        const P = Math.max(0, valA);
        const r = Math.max(0, valB) / 100;
        const t = Math.max(0.25, valC);
        const maturity = P * Math.pow(1 + r / 4, 4 * t);
        const interest = maturity - P;
        return {
          labelA: 'FD Deposit Amount (Principal)',
          labelB: 'Annual Interest Rate (% p.a.)',
          labelC: 'FD Tenure (Years, Quarterly Compounding)',
          primaryTitle: 'FD Maturity Value',
          primaryValue: maturity.toLocaleString(undefined, { maximumFractionDigits: 0 }),
          rows: [
            ['Total Interest Earned', `+${interest.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
            ['Invested Principal', P.toLocaleString()],
          ],
        };
      }
      case 'rd-maturity-calculator': {
        const M = Math.max(0, valA);
        const r = Math.max(0, valB) / 100 / 12;
        const n = Math.max(1, Math.round(valC));
        const invested = M * n;
        const maturity = r === 0 ? invested : M * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
        const interest = maturity - invested;
        return {
          labelA: 'Monthly RD Deposit',
          labelB: 'Annual Interest Rate (% p.a.)',
          labelC: 'Tenure (Months)',
          primaryTitle: 'RD Maturity Value',
          primaryValue: maturity.toLocaleString(undefined, { maximumFractionDigits: 0 }),
          rows: [
            ['Total Deposited Principal', invested.toLocaleString()],
            ['Total Interest Earned', `+${interest.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
          ],
        };
      }
      case 'cagr-calculator': {
        const start = Math.max(1, valA);
        const end = Math.max(0, valB);
        const yrs = Math.max(0.5, valC);
        const cagr = (Math.pow(end / start, 1 / yrs) - 1) * 100;
        const absGain = ((end - start) / start) * 100;
        return {
          labelA: 'Initial Investment Value',
          labelB: 'Final Maturity Value',
          labelC: 'Duration (Years)',
          primaryTitle: 'Compound Annual Growth Rate (CAGR)',
          primaryValue: `${cagr.toFixed(2)}% p.a.`,
          rows: [
            ['Absolute Return (%)', `${absGain >= 0 ? '+' : ''}${absGain.toFixed(2)}%`],
            ['Net Wealth Gain', (end - start).toLocaleString()],
          ],
        };
      }
      case 'break-even-calculator': {
        const fixed = Math.max(0, valA);
        const varCost = Math.max(0, valB);
        const price = Math.max(varCost + 0.01, valC);
        const marginPerUnit = price - varCost;
        const units = Math.ceil(fixed / marginPerUnit);
        const revenue = units * price;
        return {
          labelA: 'Total Fixed Costs',
          labelB: 'Variable Cost per Unit',
          labelC: 'Selling Price per Unit',
          primaryTitle: 'Break-Even Units Required',
          primaryValue: `${units.toLocaleString()} units`,
          rows: [
            ['Break-Even Revenue', revenue.toLocaleString(undefined, { maximumFractionDigits: 0 })],
            ['Contribution Margin / Unit', marginPerUnit.toFixed(2)],
          ],
        };
      }
      case 'salary-hike-calculator': {
        const cur = Math.max(0, valA);
        const hikePct = valB;
        const months = Math.max(1, valC);
        const inc = cur * (hikePct / 100);
        const newSal = cur + inc;
        return {
          labelA: 'Current Salary (CTC / Annual or Monthly)',
          labelB: 'Hike / Increment Percentage (%)',
          labelC: 'Pay Periods per Year (e.g. 12 Months)',
          primaryTitle: 'New Revised Salary',
          primaryValue: newSal.toLocaleString(undefined, { maximumFractionDigits: 0 }),
          rows: [
            ['Total Hike Amount', `+${inc.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
            ['Per-Period (Monthly) New Pay', (newSal / months).toLocaleString(undefined, { maximumFractionDigits: 0 })],
          ],
        };
      }
      case 'inflation-calculator': {
        const curCost = Math.max(0, valA);
        const inf = Math.max(0, valB) / 100;
        const yrs = Math.max(1, valC);
        const futureCost = curCost * Math.pow(1 + inf, yrs);
        const purchasingPower = curCost / Math.pow(1 + inf, yrs);
        return {
          labelA: 'Current Cost / Expense Amount',
          labelB: 'Annual Inflation Rate (% p.a.)',
          labelC: 'Time Horizon (Years)',
          primaryTitle: 'Future Inflation-Adjusted Cost',
          primaryValue: futureCost.toLocaleString(undefined, { maximumFractionDigits: 0 }),
          rows: [
            ['Extra Cost Due to Inflation', `+${(futureCost - curCost).toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
            ['Future Purchasing Power of Current Money', purchasingPower.toLocaleString(undefined, { maximumFractionDigits: 0 })],
          ],
        };
      }
      case 'inflation-adjusted-return-calculator': {
        const nom = valA / 100;
        const inf = valB / 100;
        const realRate = ((1 + nom) / (1 + inf) - 1) * 100;
        return {
          labelA: 'Nominal Annual Return Rate (%)',
          labelB: 'Annual Inflation Rate (%)',
          labelC: 'Investment Horizon (Years)',
          primaryTitle: 'Real Inflation-Adjusted Return Rate',
          primaryValue: `${realRate.toFixed(2)}% p.a.`,
          rows: [
            ['Simple Spread (Nominal - Inflation)', `${(valA - valB).toFixed(2)}%`],
            ['Purchasing Power Multiplier', `${Math.pow(1 + realRate / 100, Math.max(1, valC)).toFixed(2)}x`],
          ],
        };
      }
      case 'roi-calculator': {
        const inv = Math.max(1, valA);
        const ret = Math.max(0, valB);
        const yrs = Math.max(0.5, valC);
        const net = ret - inv;
        const roi = (net / inv) * 100;
        const annualized = (Math.pow(ret / inv, 1 / yrs) - 1) * 100;
        return {
          labelA: 'Total Amount Invested',
          labelB: 'Final Amount Returned',
          labelC: 'Investment Duration (Years)',
          primaryTitle: 'Return on Investment (ROI)',
          primaryValue: `${roi >= 0 ? '+' : ''}${roi.toFixed(2)}%`,
          rows: [
            ['Net Profit / Gain', `${net >= 0 ? '+' : ''}${net.toLocaleString()}`],
            ['Annualized ROI', `${isNaN(annualized) ? '0.00' : annualized.toFixed(2)}% p.a.`],
          ],
        };
      }
      case 'tip-calculator': {
        const bill = Math.max(0, valA);
        const tipPct = Math.max(0, valB);
        const ppl = Math.max(1, Math.round(valC));
        const tip = bill * (tipPct / 100);
        const tot = bill + tip;
        return {
          labelA: 'Bill Subtotal Amount',
          labelB: 'Tip Percentage (%)',
          labelC: 'Number of People',
          primaryTitle: 'Per-Person Total Share',
          primaryValue: (tot / ppl).toFixed(2),
          rows: [
            ['Total Tip Amount', tip.toFixed(2)],
            ['Total Bill (With Tip)', tot.toFixed(2)],
          ],
        };
      }
      case 'bmi-calculator': {
        const wKg = Math.max(10, valA);
        const hCm = Math.max(50, valB);
        const hM = hCm / 100;
        const bmi = wKg / (hM * hM);
        const cat =
          bmi < 18.5
            ? 'Underweight (< 18.5)'
            : bmi < 25
              ? 'Normal / Healthy Weight (18.5 – 24.9)'
              : bmi < 30
                ? 'Overweight (25.0 – 29.9)'
                : 'Obese (≥ 30.0)';
        return {
          labelA: 'Weight (Kilograms - kg)',
          labelB: 'Height (Centimeters - cm)',
          labelC: 'Age (Years)',
          primaryTitle: 'Body Mass Index (BMI)',
          primaryValue: `${bmi.toFixed(1)} kg/m²`,
          rows: [
            ['WHO BMI Category', cat],
            ['Healthy Weight Range for Height', `${(18.5 * hM * hM).toFixed(1)} – ${(24.9 * hM * hM).toFixed(1)} kg`],
          ],
        };
      }
      case 'calorie-bmr-calculator': {
        const wKg = Math.max(20, valA);
        const hCm = Math.max(80, valB);
        const age = Math.max(10, valC);
        const bmr = Math.round(10 * wKg + 6.25 * hCm - 5 * age + 5);
        return {
          labelA: 'Weight (kg)',
          labelB: 'Height (cm)',
          labelC: 'Age (Years)',
          primaryTitle: 'Basal Metabolic Rate (BMR)',
          primaryValue: `${bmr.toLocaleString()} kcal / day`,
          rows: [
            ['Light Activity Maintenance (1.375x)', `${Math.round(bmr * 1.375).toLocaleString()} kcal/day`],
            ['Moderate Exercise Maintenance (1.55x)', `${Math.round(bmr * 1.55).toLocaleString()} kcal/day`],
          ],
        };
      }
      case 'fuel-cost-calculator': {
        const dist = Math.max(0, valA);
        const eff = Math.max(0.5, valB);
        const price = Math.max(0, valC);
        const liters = dist / eff;
        const cost = liters * price;
        return {
          labelA: 'Trip Distance (km or miles)',
          labelB: 'Vehicle Fuel Efficiency (km/L or MPG)',
          labelC: 'Fuel Price per Liter / Gallon',
          primaryTitle: 'Estimated Trip Fuel Cost',
          primaryValue: cost.toFixed(2),
          rows: [
            ['Total Fuel Required', `${liters.toFixed(2)} units (L / gal)`],
            ['Cost per km / mile', (cost / Math.max(1, dist)).toFixed(2)],
          ],
        };
      }
    }
  }, [mode, valA, valB, valC]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setValA((a) => a);
        }}
        onClear={() => {
          setValA(100);
          setValB(10);
          setValC(5);
        }}
        copyText={`${config.primaryTitle}: ${config.primaryValue} | ${config.rows.map((r) => `${r[0]}: ${r[1]}`).join(' | ')}`}
        copyLabel="Copy Calculation"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {config.labelA}
            </label>
            <input
              type="number"
              step="any"
              value={valA}
              onChange={(e) => setValA(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {config.labelB}
            </label>
            <input
              type="number"
              step="any"
              value={valB}
              onChange={(e) => setValB(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {config.labelC}
            </label>
            <input
              type="number"
              step="any"
              value={valC}
              onChange={(e) => setValC(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
        </div>
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-3 font-mono tabular-nums">
          <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">{config.primaryTitle}</div>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-0.5">
              {config.primaryValue}
            </div>
          </div>
          {config.rows.map(([k, v]) => (
            <div key={k} className="flex justify-between text-xs">
              <span className="font-sans text-slate-500">{k}:</span>
              <span className="font-semibold text-slate-900 dark:text-white">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const FdCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="fd-calculator" />;
export const RdMaturityCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="rd-maturity-calculator" />;
export const CagrCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="cagr-calculator" />;
export const BreakEvenCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="break-even-calculator" />;
export const SalaryHikeCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="salary-hike-calculator" />;
export const InflationCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="inflation-calculator" />;
export const InflationAdjustedReturnCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="inflation-adjusted-return-calculator" />;
export const RoiCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="roi-calculator" />;
export const TipCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="tip-calculator" />;
export const BmiCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="bmi-calculator" />;
export const CalorieBmrCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="calorie-bmr-calculator" />;
export const FuelCostCalculatorTool: React.FC = () => <FinancialDecisionWorkspace mode="fuel-cost-calculator" />;

// ==================== GROUP F: UNIT, TIME & NUMBER CONVERTERS (68-78) ====================

const UNIT_TABLES: Record<
  'length' | 'weight' | 'storage' | 'speed' | 'area' | 'time',
  { name: string; factor: number }[]
> = {
  length: [
    { name: 'Millimeters (mm)', factor: 0.001 },
    { name: 'Centimeters (cm)', factor: 0.01 },
    { name: 'Meters (m)', factor: 1 },
    { name: 'Kilometers (km)', factor: 1000 },
    { name: 'Inches (in)', factor: 0.0254 },
    { name: 'Feet (ft)', factor: 0.3048 },
    { name: 'Yards (yd)', factor: 0.9144 },
    { name: 'Miles (mi)', factor: 1609.344 },
  ],
  weight: [
    { name: 'Milligrams (mg)', factor: 0.000001 },
    { name: 'Grams (g)', factor: 0.001 },
    { name: 'Kilograms (kg)', factor: 1 },
    { name: 'Metric Tons (t)', factor: 1000 },
    { name: 'Ounces (oz)', factor: 0.0283495 },
    { name: 'Pounds (lb)', factor: 0.45359237 },
  ],
  storage: [
    { name: 'Bytes (B)', factor: 1 },
    { name: 'Kilobytes (KB)', factor: 1024 },
    { name: 'Megabytes (MB)', factor: 1048576 },
    { name: 'Gigabytes (GB)', factor: 1073741824 },
    { name: 'Terabytes (TB)', factor: 1099511627776 },
  ],
  speed: [
    { name: 'Meters per second (m/s)', factor: 1 },
    { name: 'Kilometers per hour (km/h)', factor: 0.2777778 },
    { name: 'Miles per hour (mph)', factor: 0.44704 },
    { name: 'Knots (kn)', factor: 0.514444 },
  ],
  area: [
    { name: 'Square Meters (sq m)', factor: 1 },
    { name: 'Square Kilometers (sq km)', factor: 1000000 },
    { name: 'Square Feet (sq ft)', factor: 0.092903 },
    { name: 'Square Yards (sq yd)', factor: 0.836127 },
    { name: 'Acres (ac)', factor: 4046.856 },
    { name: 'Hectares (ha)', factor: 10000 },
  ],
  time: [
    { name: 'Seconds (sec)', factor: 1 },
    { name: 'Minutes (min)', factor: 60 },
    { name: 'Hours (hr)', factor: 3600 },
    { name: 'Days (d)', factor: 86400 },
    { name: 'Weeks (wk)', factor: 604800 },
    { name: 'Months (30.44d avg)', factor: 2629746 },
    { name: 'Years (365.25d)', factor: 31557600 },
  ],
};

export const MultiUnitConverterWorkspace: React.FC<{
  category: 'length' | 'weight' | 'storage' | 'speed' | 'area' | 'time';
}> = ({ category }) => {
  const units = UNIT_TABLES[category];
  const [amount, setAmount] = useState(100);
  const [fromIdx, setFromIdx] = useState(2);

  const safeIdx = Math.min(fromIdx, units.length - 1);
  const baseValue = amount * units[safeIdx].factor;

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => setAmount(250)}
        onClear={() => setAmount(1)}
        copyText={units
          .map((u) => `${(baseValue / u.factor).toFixed(4)} ${u.name}`)
          .join(' | ')}
        copyLabel="Copy All Conversions"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div>
          <label className="block text-xs font-semibold mb-1">Input Value</label>
          <input
            type="number"
            step="any"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">From Unit</label>
          <select
            value={safeIdx}
            onChange={(e) => setFromIdx(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
          >
            {units.map((u, i) => (
              <option key={u.name} value={i}>
                {u.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono tabular-nums">
        {units.map((u) => {
          const val = baseValue / u.factor;
          return (
            <div
              key={u.name}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800"
            >
              <div className="text-xs font-sans text-slate-500">{u.name}</div>
              <div className="text-lg font-bold text-blue-600 dark:text-blue-400 mt-0.5 truncate">
                {val >= 0.01 && val < 1e9
                  ? val.toLocaleString(undefined, { maximumFractionDigits: 4 })
                  : val.toExponential(4)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const LengthConverterTool: React.FC = () => <MultiUnitConverterWorkspace category="length" />;
export const WeightConverterTool: React.FC = () => <MultiUnitConverterWorkspace category="weight" />;
export const DataStorageConverterTool: React.FC = () => <MultiUnitConverterWorkspace category="storage" />;
export const SpeedConverterTool: React.FC = () => <MultiUnitConverterWorkspace category="speed" />;
export const AreaConverterTool: React.FC = () => <MultiUnitConverterWorkspace category="area" />;
export const TimeUnitConverterTool: React.FC = () => <MultiUnitConverterWorkspace category="time" />;

export const TemperatureConverterTool: React.FC = () => {
  const [val, setVal] = useState(25);
  const [scale, setScale] = useState<'C' | 'F' | 'K'>('C');

  const res = useMemo(() => {
    const c =
      scale === 'C'
        ? val
        : scale === 'F'
          ? ((val - 32) * 5) / 9
          : val - 273.15;
    const f = (c * 9) / 5 + 32;
    const k = c + 273.15;
    return { c, f, k };
  }, [val, scale]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setVal(37);
          setScale('C');
        }}
        onClear={() => {
          setVal(0);
          setScale('C');
        }}
        copyText={`${res.c.toFixed(2)} °C | ${res.f.toFixed(2)} °F | ${res.k.toFixed(2)} K`}
        copyLabel="Copy Temperatures"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <input
          type="number"
          step="any"
          value={val}
          onChange={(e) => setVal(Number(e.target.value) || 0)}
          className="px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
        />
        <select
          value={scale}
          onChange={(e) => setScale(e.target.value as 'C' | 'F' | 'K')}
          className="px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
        >
          <option value="C">Celsius (°C)</option>
          <option value="F">Fahrenheit (°F)</option>
          <option value="K">Kelvin (K)</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono tabular-nums">
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-sans text-slate-500">Celsius</div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">{res.c.toFixed(2)} °C</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-sans text-slate-500">Fahrenheit</div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">{res.f.toFixed(2)} °F</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-sans text-slate-500">Kelvin</div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">{res.k.toFixed(2)} K</div>
        </div>
      </div>
    </div>
  );
};

export const TimezoneConverterTool: React.FC = () => {
  const [hour, setHour] = useState(14);
  const [minute, setMinute] = useState(30);
  const [fromOffset, setFromOffset] = useState(5.5); // IST

  const zones = [
    { name: 'UTC / GMT (00:00)', offset: 0 },
    { name: 'IST — India Standard Time (+05:30)', offset: 5.5 },
    { name: 'EST — US Eastern (-05:00)', offset: -5 },
    { name: 'PST — US Pacific (-08:00)', offset: -8 },
    { name: 'CET — Central Europe (+01:00)', offset: 1 },
    { name: 'JST — Tokyo (+09:00)', offset: 9 },
  ];

  const utcMins = hour * 60 + minute - fromOffset * 60;

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setHour(9);
          setMinute(30);
          setFromOffset(5.5);
        }}
        onClear={() => {
          setHour(12);
          setMinute(0);
          setFromOffset(0);
        }}
        copyText={`Base Time: ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} (UTC${fromOffset >= 0 ? '+' : ''}${fromOffset})`}
        copyLabel="Copy Timezone Schedule"
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div>
          <label className="block text-xs font-semibold mb-1">Hour (0–23)</label>
          <input
            type="number"
            min={0}
            max={23}
            value={hour}
            onChange={(e) => setHour(Math.min(23, Math.max(0, Number(e.target.value) || 0)))}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Minute (0–59)</label>
          <input
            type="number"
            min={0}
            max={59}
            value={minute}
            onChange={(e) => setMinute(Math.min(59, Math.max(0, Number(e.target.value) || 0)))}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Source Time Zone</label>
          <select
            value={fromOffset}
            onChange={(e) => setFromOffset(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
          >
            {zones.map((z) => (
              <option key={z.name} value={z.offset}>
                {z.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono tabular-nums">
        {zones.map((z) => {
          const total = ((utcMins + z.offset * 60) % 1440 + 1440) % 1440;
          const hh = String(Math.floor(total / 60)).padStart(2, '0');
          const mm = String(Math.round(total % 60)).padStart(2, '0');
          return (
            <div key={z.name} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="text-xs font-sans text-slate-500">{z.name}</div>
              <div className="text-xl font-bold text-blue-600 dark:text-blue-400 mt-1">
                {hh}:{mm}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const BaseNumberConverterTool: React.FC = () => {
  const [input, setInput] = useState('255');
  const [base, setBase] = useState<2 | 8 | 10 | 16>(10);

  const parsed = useMemo(() => {
    const clean = input.trim();
    const n = parseInt(clean, base);
    if (isNaN(n)) return null;
    return {
      dec: n.toString(10),
      bin: n.toString(2),
      oct: n.toString(8),
      hex: n.toString(16).toUpperCase(),
    };
  }, [input, base]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setInput('4096');
          setBase(10);
        }}
        onClear={() => setInput('0')}
        copyText={parsed ? `DEC: ${parsed.dec} | HEX: 0x${parsed.hex} | BIN: ${parsed.bin} | OCT: ${parsed.oct}` : ''}
        copyLabel="Copy All Bases"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
        />
        <select
          value={base}
          onChange={(e) => setBase(Number(e.target.value) as 2 | 8 | 10 | 16)}
          className="px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
        >
          <option value={10}>Decimal (Base 10)</option>
          <option value={16}>Hexadecimal (Base 16)</option>
          <option value={2}>Binary (Base 2)</option>
          <option value={8}>Octal (Base 8)</option>
        </select>
      </div>
      {parsed && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono tabular-nums">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Decimal (Base 10)</div>
            <div className="text-lg font-bold text-blue-600 dark:text-blue-400 break-all">{parsed.dec}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Hexadecimal (Base 16)</div>
            <div className="text-lg font-bold text-blue-600 dark:text-blue-400 break-all">0x{parsed.hex}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Binary (Base 2)</div>
            <div className="text-lg font-bold text-blue-600 dark:text-blue-400 break-all">{parsed.bin}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Octal (Base 8)</div>
            <div className="text-lg font-bold text-blue-600 dark:text-blue-400 break-all">{parsed.oct}</div>
          </div>
        </div>
      )}
    </div>
  );
};

function numToWordsUnder1000(n: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  if (n === 0) return '';
  if (n < 20) return ones[n];
  if (n < 100) return `${tens[Math.floor(n / 10)]}${n % 10 ? ' ' + ones[n % 10] : ''}`;
  return `${ones[Math.floor(n / 100)]} Hundred${n % 100 ? ' ' + numToWordsUnder1000(n % 100) : ''}`;
}

export const NumberToWordsConverterTool: React.FC = () => {
  const [num, setNum] = useState(1254500);

  const words = useMemo(() => {
    const n = Math.floor(Math.abs(num));
    if (n === 0) return { indian: 'Zero', intl: 'Zero' };
    // Indian system
    const crore = Math.floor(n / 10000000);
    const lakh = Math.floor((n % 10000000) / 100000);
    const thousand = Math.floor((n % 100000) / 1000);
    const rem = n % 1000;
    const indParts: string[] = [];
    if (crore) indParts.push(`${numToWordsUnder1000(crore)} Crore`);
    if (lakh) indParts.push(`${numToWordsUnder1000(lakh)} Lakh`);
    if (thousand) indParts.push(`${numToWordsUnder1000(thousand)} Thousand`);
    if (rem) indParts.push(numToWordsUnder1000(rem));

    // International system
    const million = Math.floor(n / 1000000);
    const intlThousand = Math.floor((n % 1000000) / 1000);
    const intlParts: string[] = [];
    if (million) intlParts.push(`${numToWordsUnder1000(million)} Million`);
    if (intlThousand) intlParts.push(`${numToWordsUnder1000(intlThousand)} Thousand`);
    if (rem) intlParts.push(numToWordsUnder1000(rem));

    return {
      indian: indParts.join(' '),
      intl: intlParts.join(' '),
    };
  }, [num]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => setNum(2575000)}
        onClear={() => setNum(0)}
        copyText={`Indian: ${words.indian} | International: ${words.intl}`}
        copyLabel="Copy Words"
      />
      <input
        type="number"
        value={num}
        onChange={(e) => setNum(Number(e.target.value) || 0)}
        className="w-full max-w-md px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums mb-4"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 mb-1">Indian Numbering System (Lakhs / Crores)</div>
          <div className="text-base font-bold text-blue-600 dark:text-blue-400">{words.indian} Only</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 mb-1">International System (Millions)</div>
          <div className="text-base font-bold text-slate-900 dark:text-white">{words.intl}</div>
        </div>
      </div>
    </div>
  );
};

export const RomanNumeralConverterTool: React.FC = () => {
  const [num, setNum] = useState(2026);

  const roman = useMemo(() => {
    let n = Math.min(3999, Math.max(1, Math.floor(num)));
    const map: [number, string][] = [
      [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
      [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
      [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
    ];
    let res = '';
    for (const [val, sym] of map) {
      while (n >= val) {
        res += sym;
        n -= val;
      }
    }
    return res;
  }, [num]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => setNum(2026)}
        onClear={() => setNum(1)}
        copyText={`${num} = ${roman}`}
        copyLabel="Copy Roman Numeral"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Standard Number (1 – 3999)</label>
          <input
            type="number"
            min={1}
            max={3999}
            value={num}
            onChange={(e) => setNum(Number(e.target.value) || 1)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500">Roman Numeral Output</div>
          <div className="text-3xl font-bold font-mono text-blue-600 dark:text-blue-400 mt-1">{roman}</div>
        </div>
      </div>
    </div>
  );
};
