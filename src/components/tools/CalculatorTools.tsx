import React, { useState, useMemo } from 'react';
import { WorkspaceToolbar } from '../ui/ToolActionToolbar';

// 21. Discount & Final Price Calculator (/discount-calculator)
export const DiscountCalculatorTool: React.FC = () => {
  const [originalPrice, setOriginalPrice] = useState(2499);
  const [discount1, setDiscount1] = useState(20);
  const [extraDiscountPct, setExtraDiscountPct] = useState(10);
  const [flatCoupon, setFlatCoupon] = useState(0);
  const [taxPct, setTaxPct] = useState(0);

  const calc = useMemo(() => {
    const base = Math.max(0, originalPrice);
    const d1 = Math.min(100, Math.max(0, discount1));
    const d2 = Math.min(100, Math.max(0, extraDiscountPct));
    const flat = Math.max(0, flatCoupon);
    const tax = Math.max(0, taxPct);

    const afterFirst = base * (1 - d1 / 100);
    const afterSecond = afterFirst * (1 - d2 / 100);
    const afterFlat = Math.max(0, afterSecond - flat);
    const totalSavings = Math.max(0, base - afterFlat);
    const effectiveDiscountPct = base > 0 ? (totalSavings / base) * 100 : 0;
    const taxAmount = afterFlat * (tax / 100);
    const finalPayable = afterFlat + taxAmount;

    return {
      afterFirst,
      afterFlat,
      totalSavings,
      effectiveDiscountPct,
      taxAmount,
      finalPayable,
    };
  }, [originalPrice, discount1, extraDiscountPct, flatCoupon, taxPct]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setOriginalPrice(4500);
          setDiscount1(25);
          setExtraDiscountPct(10);
          setFlatCoupon(150);
          setTaxPct(0);
        }}
        onClear={() => {
          setOriginalPrice(1000);
          setDiscount1(15);
          setExtraDiscountPct(0);
          setFlatCoupon(0);
          setTaxPct(0);
        }}
        copyText={`Original: ${originalPrice.toFixed(2)} | Final Payable: ${calc.finalPayable.toFixed(2)} | Total Saved: ${calc.totalSavings.toFixed(2)} (${calc.effectiveDiscountPct.toFixed(1)}% off)`}
        copyLabel="Copy Price Breakdown"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Original Listed Price
            </label>
            <input
              type="number"
              min={0}
              step="any"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Primary Discount (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step="any"
              value={discount1}
              onChange={(e) => setDiscount1(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Stacked Secondary Discount (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step="any"
              value={extraDiscountPct}
              onChange={(e) => setExtraDiscountPct(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Extra Flat Coupon Off
            </label>
            <input
              type="number"
              min={0}
              step="any"
              value={flatCoupon}
              onChange={(e) => setFlatCoupon(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Optional Sales Tax / VAT (%)
            </label>
            <input
              type="number"
              min={0}
              step="any"
              value={taxPct}
              onChange={(e) => setTaxPct(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="text-xs text-slate-500">Final Payable Price</div>
            <div className="text-4xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
              {calc.finalPayable.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
            <div className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
              You Save: {calc.totalSavings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({calc.effectiveDiscountPct.toFixed(2)}% Effective Discount)
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs font-mono tabular-nums">
            <div className="flex justify-between">
              <span className="font-sans text-slate-500">After {discount1}% Primary Discount:</span>
              <span>{calc.afterFirst.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-sans text-slate-500">Discounted Subtotal:</span>
              <span>{calc.afterFlat.toFixed(2)}</span>
            </div>
            {taxPct > 0 && (
              <div className="flex justify-between">
                <span className="font-sans text-slate-500">Tax ({taxPct}%):</span>
                <span>+{calc.taxAmount.toFixed(2)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 22. GST Inclusive & Exclusive Calculator (/gst-calculator)
export const GstCalculatorTool: React.FC = () => {
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<'exclusive' | 'inclusive'>('exclusive');

  const calc = useMemo(() => {
    const safeAmt = Math.max(0, amount);
    const safeRate = Math.max(0, rate);

    let netPrice = 0;
    let gstAmount = 0;
    let grossTotal = 0;

    if (mode === 'exclusive') {
      netPrice = safeAmt;
      gstAmount = safeAmt * (safeRate / 100);
      grossTotal = netPrice + gstAmount;
    } else {
      grossTotal = safeAmt;
      netPrice = safeAmt / (1 + safeRate / 100);
      gstAmount = grossTotal - netPrice;
    }

    const halfGst = gstAmount / 2;

    return { netPrice, gstAmount, grossTotal, halfGst };
  }, [amount, rate, mode]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setAmount(25000);
          setRate(18);
          setMode('inclusive');
        }}
        onClear={() => {
          setAmount(1000);
          setRate(18);
          setMode('exclusive');
        }}
        copyText={`Base Price: ${calc.netPrice.toFixed(2)} | Total GST (${rate}%): ${calc.gstAmount.toFixed(2)} (CGST: ${calc.halfGst.toFixed(2)}, SGST: ${calc.halfGst.toFixed(2)}) | Final Total: ${calc.grossTotal.toFixed(2)}`}
        copyLabel="Copy GST Breakdown"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setMode('exclusive')}
              className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'exclusive'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              GST Exclusive (Add GST to Base)
            </button>
            <button
              type="button"
              onClick={() => setMode('inclusive')}
              className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'inclusive'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              GST Inclusive (Extract GST from Total)
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {mode === 'exclusive' ? 'Base Amount (Excluding GST)' : 'Gross Invoice Amount (Including GST)'}
            </label>
            <input
              type="number"
              min={0}
              step="any"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Select GST Slab (%) or Enter Custom Rate
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {[3, 5, 12, 18, 28].map((slab) => (
                <button
                  key={slab}
                  type="button"
                  onClick={() => setRate(slab)}
                  className={`px-3.5 py-2 text-xs font-mono font-semibold rounded-lg border transition-colors cursor-pointer ${
                    rate === slab
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {slab}%
                </button>
              ))}
              <input
                type="number"
                min={0}
                max={100}
                step="any"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value) || 0)}
                className="w-24 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono tabular-nums"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-3 font-mono tabular-nums">
          <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Gross Invoice Amount (Incl. GST)</div>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mt-0.5">
              {calc.grossTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>

          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Net Base Price (Excl. GST):</span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {calc.netPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Total GST ({rate}%):</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {calc.gstAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 pt-1">
            <span className="font-sans">CGST ({(rate / 2).toFixed(2)}%):</span>
            <span>{calc.halfGst.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
            <span className="font-sans">SGST ({(rate / 2).toFixed(2)}%):</span>
            <span>{calc.halfGst.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 23. Profit Margin & Markup Calculator (/profit-margin-calculator)
export const ProfitMarginCalculatorTool: React.FC = () => {
  const [costPrice, setCostPrice] = useState(650);
  const [sellingPrice, setSellingPrice] = useState(1000);
  const [unitsSold, setUnitsSold] = useState(1);

  const calc = useMemo(() => {
    const cost = Math.max(0, costPrice);
    const sell = Math.max(0, sellingPrice);
    const qty = Math.max(1, unitsSold);

    const unitProfit = sell - cost;
    const totalProfit = unitProfit * qty;
    const grossMarginPct = sell > 0 ? (unitProfit / sell) * 100 : 0;
    const markupPct = cost > 0 ? (unitProfit / cost) * 100 : 0;

    return {
      unitProfit,
      totalProfit,
      grossMarginPct,
      markupPct,
    };
  }, [costPrice, sellingPrice, unitsSold]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setCostPrice(1200);
          setSellingPrice(1850);
          setUnitsSold(50);
        }}
        onClear={() => {
          setCostPrice(100);
          setSellingPrice(150);
          setUnitsSold(1);
        }}
        copyText={`Cost: ${costPrice} | Selling: ${sellingPrice} | Unit Profit: ${calc.unitProfit.toFixed(2)} | Gross Margin: ${calc.grossMarginPct.toFixed(2)}% | Markup: ${calc.markupPct.toFixed(2)}%`}
        copyLabel="Copy Margin Summary"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Unit Cost Price (COGS)
          </label>
          <input
            type="number"
            min={0}
            step="any"
            value={costPrice}
            onChange={(e) => setCostPrice(Number(e.target.value) || 0)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Unit Selling Price (Revenue)
          </label>
          <input
            type="number"
            min={0}
            step="any"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(Number(e.target.value) || 0)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Quantity / Units Sold
          </label>
          <input
            type="number"
            min={1}
            value={unitsSold}
            onChange={(e) => setUnitsSold(Math.max(1, Number(e.target.value) || 1))}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono tabular-nums">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-sans text-slate-500">Gross Profit Margin</div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
            {calc.grossMarginPct.toFixed(2)}%
          </div>
          <div className="text-[11px] font-sans text-slate-400 mt-1">(Profit ÷ Revenue)</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-sans text-slate-500">Markup Percentage</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {calc.markupPct.toFixed(2)}%
          </div>
          <div className="text-[11px] font-sans text-slate-400 mt-1">(Profit ÷ Cost)</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-sans text-slate-500">Net Profit per Unit</div>
          <div
            className={`text-2xl font-bold mt-1 ${
              calc.unitProfit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'
            }`}
          >
            {calc.unitProfit.toFixed(2)}
          </div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-sans text-slate-500">Total Profit ({unitsSold} units)</div>
          <div
            className={`text-2xl font-bold mt-1 ${
              calc.totalProfit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'
            }`}
          >
            {calc.totalProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      </div>
    </div>
  );
};

// 24. Loan Prepayment & Extra EMI Calculator (/loan-prepayment-calculator)
export const LoanPrepaymentCalculatorTool: React.FC = () => {
  const [principal, setPrincipal] = useState(500000);
  const [annualRate, setAnnualRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(15);
  const [extraMonthly, setExtraMonthly] = useState(2000);
  const [lumpSum, setLumpSum] = useState(25000);

  const sim = useMemo(() => {
    const P = Math.max(0, principal);
    const r = Math.max(0, annualRate) / 12 / 100;
    const n = Math.max(1, Math.round(tenureYears * 12));

    if (P === 0) {
      return {
        emi: 0,
        origInterest: 0,
        newInterest: 0,
        interestSaved: 0,
        origMonths: n,
        newMonths: 0,
        monthsSaved: 0,
      };
    }

    const emi =
      r === 0
        ? P / n
        : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    const origTotalPayment = emi * n;
    const origInterest = Math.max(0, origTotalPayment - P);

    // Simulate month-by-month with lump sum applied at month 1 and extraMonthly each month
    let balance = Math.max(0, P - Math.max(0, lumpSum));
    let newInterest = 0;
    let months = 0;
    const monthlyPay = emi + Math.max(0, extraMonthly);

    while (balance > 0.01 && months < n * 2) {
      months++;
      const interestForMonth = balance * r;
      newInterest += interestForMonth;
      const principalPaid = monthlyPay - interestForMonth;
      if (principalPaid <= 0) {
        months = n;
        break;
      }
      balance = Math.max(0, balance - principalPaid);
    }

    const interestSaved = Math.max(0, origInterest - newInterest);
    const monthsSaved = Math.max(0, n - months);

    return {
      emi,
      origInterest,
      newInterest,
      interestSaved,
      origMonths: n,
      newMonths: months,
      monthsSaved,
    };
  }, [principal, annualRate, tenureYears, extraMonthly, lumpSum]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setPrincipal(2500000);
          setAnnualRate(9.0);
          setTenureYears(20);
          setExtraMonthly(5000);
          setLumpSum(100000);
        }}
        onClear={() => {
          setPrincipal(500000);
          setAnnualRate(8.5);
          setTenureYears(10);
          setExtraMonthly(0);
          setLumpSum(0);
        }}
        copyText={`Standard EMI: ${sim.emi.toFixed(2)} | Interest Saved: ${sim.interestSaved.toFixed(0)} | Tenure Reduced: ${sim.monthsSaved} months`}
        copyLabel="Copy Loan Summary"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Loan Principal Amount
            </label>
            <input
              type="number"
              min={0}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Annual Interest Rate (%)
            </label>
            <input
              type="number"
              min={0}
              step="0.1"
              value={annualRate}
              onChange={(e) => setAnnualRate(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Loan Tenure (Years)
            </label>
            <input
              type="number"
              min={1}
              max={40}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value) || 1)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Extra Monthly Prepayment (+EMI)
            </label>
            <input
              type="number"
              min={0}
              value={extraMonthly}
              onChange={(e) => setExtraMonthly(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              One-Time Lump-Sum Prepayment
            </label>
            <input
              type="number"
              min={0}
              value={lumpSum}
              onChange={(e) => setLumpSum(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-3 font-mono tabular-nums">
          <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Total Interest Saved</div>
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
              {Math.round(sim.interestSaved).toLocaleString()}
            </div>
            <div className="text-xs font-sans text-slate-600 dark:text-slate-300 mt-1">
              Loan finishes <strong>{sim.monthsSaved} months</strong> ({(sim.monthsSaved / 12).toFixed(1)} yrs) earlier
            </div>
          </div>

          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Standard Monthly EMI:</span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {Math.round(sim.emi).toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Original Total Interest:</span>
            <span>{Math.round(sim.origInterest).toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Revised Total Interest:</span>
            <span className="text-blue-600 dark:text-blue-400 font-semibold">
              {Math.round(sim.newInterest).toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Revised Tenure:</span>
            <span>
              {sim.newMonths} mos (vs {sim.origMonths} mos)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 25. Percentage & Marks Calculator (/percentage-calculator)
export const PercentageCalculatorTool: React.FC = () => {
  const [pctX, setPctX] = useState(18);
  const [pctY, setPctY] = useState(2500);

  const [partVal, setPartVal] = useState(432);
  const [totalVal, setTotalVal] = useState(500);

  const [fromVal, setFromVal] = useState(1200);
  const [toVal, setToVal] = useState(1560);

  const res1 = (pctX / 100) * pctY;
  const res2 = totalVal !== 0 ? (partVal / totalVal) * 100 : 0;
  const res3 = fromVal !== 0 ? ((toVal - fromVal) / Math.abs(fromVal)) * 100 : 0;

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setPctX(25);
          setPctY(4800);
          setPartVal(465);
          setTotalVal(500);
          setFromVal(800);
          setToVal(1040);
        }}
        onClear={() => {
          setPctX(10);
          setPctY(100);
          setPartVal(50);
          setTotalVal(100);
          setFromVal(100);
          setToVal(120);
        }}
        copyText={`${pctX}% of ${pctY} = ${res1.toFixed(2)} | ${partVal} / ${totalVal} = ${res2.toFixed(2)}% | Change from ${fromVal} to ${toVal} = ${res3 >= 0 ? '+' : ''}${res3.toFixed(2)}%`}
        copyLabel="Copy All Results"
      />

      <div className="space-y-4">
        {/* Card 1: X% of Y */}
        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium">What is</span>
            <input
              type="number"
              step="any"
              value={pctX}
              onChange={(e) => setPctX(Number(e.target.value) || 0)}
              className="w-24 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono tabular-nums"
            />
            <span className="font-medium">% of</span>
            <input
              type="number"
              step="any"
              value={pctY}
              onChange={(e) => setPctY(Number(e.target.value) || 0)}
              className="w-28 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono tabular-nums"
            />
            <span>?</span>
          </div>
          <div className="text-xl font-bold text-blue-600 dark:text-blue-400 font-mono tabular-nums">
            = {res1.toLocaleString(undefined, { maximumFractionDigits: 4 })}
          </div>
        </div>

        {/* Card 2: Exam Marks / X is what % of Y */}
        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium">Marks / Value</span>
            <input
              type="number"
              step="any"
              value={partVal}
              onChange={(e) => setPartVal(Number(e.target.value) || 0)}
              className="w-24 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono tabular-nums"
            />
            <span className="font-medium">out of Total</span>
            <input
              type="number"
              step="any"
              value={totalVal}
              onChange={(e) => setTotalVal(Number(e.target.value) || 0)}
              className="w-28 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono tabular-nums"
            />
            <span>is what %?</span>
          </div>
          <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
            = {res2.toFixed(2)}%
          </div>
        </div>

        {/* Card 3: Percentage Increase / Decrease */}
        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium">% Change from</span>
            <input
              type="number"
              step="any"
              value={fromVal}
              onChange={(e) => setFromVal(Number(e.target.value) || 0)}
              className="w-28 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono tabular-nums"
            />
            <span className="font-medium">to</span>
            <input
              type="number"
              step="any"
              value={toVal}
              onChange={(e) => setToVal(Number(e.target.value) || 0)}
              className="w-28 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono tabular-nums"
            />
          </div>
          <div
            className={`text-xl font-bold font-mono tabular-nums ${
              res3 >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'
            }`}
          >
            = {res3 >= 0 ? '+' : ''}
            {res3.toFixed(2)}%
          </div>
        </div>
      </div>
    </div>
  );
};

// 26. CGPA to Percentage Converter (/cgpa-to-percentage)
export const CgpaToPercentageTool: React.FC = () => {
  const [cgpa, setCgpa] = useState(8.6);
  const [multiplier, setMultiplier] = useState(9.5);
  const [direction, setDirection] = useState<'cgpaToPct' | 'pctToCgpa'>('cgpaToPct');
  const [pctInput, setPctInput] = useState(81.7);

  const result = useMemo(() => {
    const safeMult = multiplier > 0 ? multiplier : 9.5;
    if (direction === 'cgpaToPct') {
      const pct = Math.min(100, Math.max(0, cgpa * safeMult));
      return {
        primaryLabel: 'Equivalent Percentage',
        primaryValue: `${pct.toFixed(2)}%`,
        formula: `${cgpa} CGPA × ${safeMult} = ${pct.toFixed(2)}%`,
      };
    } else {
      const computedCgpa = Math.min(10, Math.max(0, pctInput / safeMult));
      return {
        primaryLabel: 'Equivalent CGPA (10-Point Scale)',
        primaryValue: `${computedCgpa.toFixed(2)} CGPA`,
        formula: `${pctInput}% ÷ ${safeMult} = ${computedCgpa.toFixed(2)} CGPA`,
      };
    }
  }, [cgpa, multiplier, direction, pctInput]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setDirection('cgpaToPct');
          setCgpa(9.2);
          setMultiplier(9.5);
        }}
        onClear={() => {
          setCgpa(8.0);
          setMultiplier(9.5);
          setPctInput(76.0);
        }}
        copyText={result.formula}
        copyLabel="Copy Conversion"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setDirection('cgpaToPct')}
              className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                direction === 'cgpaToPct'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              CGPA → Percentage
            </button>
            <button
              type="button"
              onClick={() => setDirection('pctToCgpa')}
              className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                direction === 'pctToCgpa'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Percentage → CGPA
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {direction === 'cgpaToPct' ? (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Enter Your CGPA (0.0 – 10.0)
                </label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  step="0.01"
                  value={cgpa}
                  onChange={(e) => setCgpa(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Enter Your Percentage (0 – 100%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step="0.1"
                  value={pctInput}
                  onChange={(e) => setPctInput(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Grading Scale Multiplier
              </label>
              <div className="flex items-center gap-2">
                {[9.5, 10, 9.0].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMultiplier(m)}
                    className={`px-3 py-2 text-xs font-mono font-semibold rounded-lg border cursor-pointer ${
                      multiplier === m
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    {m}x
                  </button>
                ))}
                <input
                  type="number"
                  step="0.1"
                  value={multiplier}
                  onChange={(e) => setMultiplier(Number(e.target.value) || 9.5)}
                  className="w-20 px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono tabular-nums"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-center">
          <div className="text-xs text-slate-500">{result.primaryLabel}</div>
          <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 font-mono tabular-nums mt-1">
            {result.primaryValue}
          </div>
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400">
            Formula: {result.formula}
          </div>
        </div>
      </div>
    </div>
  );
};

// 27. Exact Age & Next Birthday Calculator (/age-calculator)
export const AgeCalculatorTool: React.FC = () => {
  const [dob, setDob] = useState('1998-06-15');
  const [targetDate, setTargetDate] = useState('2026-12-01');

  const calc = useMemo(() => {
    const birth = new Date(`${dob}T00:00:00`);
    const target = new Date(`${targetDate}T00:00:00`);

    if (isNaN(birth.getTime()) || isNaN(target.getTime()) || birth > target) {
      return null;
    }

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    const diffMs = target.getTime() - birth.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    // Next birthday from targetDate
    let nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < target) {
      nextBday = new Date(target.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    const daysUntilNextBday = Math.round(
      (nextBday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24)
    );
    const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const nextBdayWeekday = weekdayNames[nextBday.getDay()];

    return {
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalMonths,
      daysUntilNextBday,
      nextBdayWeekday,
    };
  }, [dob, targetDate]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setDob('1995-03-22');
          setTargetDate('2026-12-01');
        }}
        onClear={() => {
          setDob('2000-01-01');
          setTargetDate('2026-12-01');
        }}
        copyText={
          calc
            ? `Exact Age: ${calc.years} years, ${calc.months} months, ${calc.days} days (${calc.totalDays.toLocaleString()} total days) | Next Birthday in ${calc.daysUntilNextBday} days (${calc.nextBdayWeekday})`
            : ''
        }
        copyLabel="Copy Age Summary"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Date of Birth
          </label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Age at Date (Target / Current Date)
          </label>
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
      </div>

      {!calc ? (
        <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300">
          Please ensure the Date of Birth is earlier than or equal to the Target Date.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono tabular-nums">
          <div className="p-4 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60">
            <div className="text-xs font-sans text-blue-700 dark:text-blue-300">Exact Age Breakdown</div>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-300 mt-1">
              {calc.years}y {calc.months}m {calc.days}d
            </div>
            <div className="text-xs font-sans text-slate-600 dark:text-slate-400 mt-1">
              {calc.years} Years, {calc.months} Months, {calc.days} Days
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Total Time Lived</div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">
              {calc.totalDays.toLocaleString()} Days
            </div>
            <div className="text-xs font-sans text-slate-500 mt-1">
              {calc.totalMonths.toLocaleString()} months · {calc.totalWeeks.toLocaleString()} weeks
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Next Birthday Countdown</div>
            <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {calc.daysUntilNextBday === 0 ? 'Happy Birthday Today!' : `In ${calc.daysUntilNextBday} Days`}
            </div>
            <div className="text-xs font-sans text-slate-500 mt-1">
              Falls on a {calc.nextBdayWeekday}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 28. Date Difference & Working Days Calculator (/date-difference-calculator)
export const DateDifferenceCalculatorTool: React.FC = () => {
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-03-31');
  const [includeEndDate, setIncludeEndDate] = useState(false);
  const [weekendMode, setWeekendMode] = useState<'satSun' | 'sunOnly'>('satSun');

  const calc = useMemo(() => {
    const d1 = new Date(`${startDate}T00:00:00`);
    const d2 = new Date(`${endDate}T00:00:00`);
    if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return null;

    const start = d1 <= d2 ? d1 : d2;
    const end = d1 <= d2 ? d2 : d1;

    const rawDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const totalDays = includeEndDate ? rawDays + 1 : rawDays;

    let workingDays = 0;
    let weekendDays = 0;
    const cur = new Date(start);
    const limit = includeEndDate ? rawDays + 1 : rawDays;

    for (let i = 0; i < limit; i++) {
      const dayOfWeek = cur.getDay();
      const isWeekend =
        weekendMode === 'satSun'
          ? dayOfWeek === 0 || dayOfWeek === 6
          : dayOfWeek === 0;
      if (isWeekend) weekendDays++;
      else workingDays++;
      cur.setDate(cur.getDate() + 1);
    }

    const weeks = (totalDays / 7).toFixed(1);
    return { totalDays, workingDays, weekendDays, weeks };
  }, [startDate, endDate, includeEndDate, weekendMode]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setStartDate('2026-04-01');
          setEndDate('2026-06-30');
          setIncludeEndDate(true);
        }}
        onClear={() => {
          setStartDate('2026-01-01');
          setEndDate('2026-01-31');
          setIncludeEndDate(false);
        }}
        copyText={
          calc
            ? `From ${startDate} to ${endDate}: ${calc.totalDays} Calendar Days | ${calc.workingDays} Working Days | ${calc.weekendDays} Weekend Days`
            : ''
        }
        copyLabel="Copy Date Difference"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Start Date
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            End Date
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 mb-5 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={includeEndDate}
            onChange={(e) => setIncludeEndDate(e.target.checked)}
          />
          <span>Include end date in count (+1 day)</span>
        </label>

        <div className="flex items-center gap-2">
          <span className="font-medium text-slate-700 dark:text-slate-300">Weekend schedule:</span>
          <select
            value={weekendMode}
            onChange={(e) => setWeekendMode(e.target.value as 'satSun' | 'sunOnly')}
            className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            <option value="satSun">Saturday & Sunday Off (5-Day Workweek)</option>
            <option value="sunOnly">Sunday Only Off (6-Day Workweek)</option>
          </select>
        </div>
      </div>

      {calc && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono tabular-nums">
          <div className="p-4 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60">
            <div className="text-xs font-sans text-blue-700 dark:text-blue-300">Working / Business Days</div>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-300 mt-1">
              {calc.workingDays.toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Total Calendar Days</div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {calc.totalDays.toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Weekend Days</div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {calc.weekendDays.toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Total Weeks</div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {calc.weeks} wks
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 29. Split Bill & Group Expense Calculator (/split-bill-calculator)
export const SplitBillCalculatorTool: React.FC = () => {
  const [billAmount, setBillAmount] = useState(3600);
  const [tipPct, setTipPct] = useState(10);
  const [peopleCount, setPeopleCount] = useState(4);

  const calc = useMemo(() => {
    const bill = Math.max(0, billAmount);
    const tip = bill * (Math.max(0, tipPct) / 100);
    const total = bill + tip;
    const people = Math.max(1, Math.round(peopleCount));
    const perPerson = total / people;
    const tipPerPerson = tip / people;

    return { bill, tip, total, people, perPerson, tipPerPerson };
  }, [billAmount, tipPct, peopleCount]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setBillAmount(4850);
          setTipPct(12);
          setPeopleCount(5);
        }}
        onClear={() => {
          setBillAmount(1000);
          setTipPct(0);
          setPeopleCount(2);
        }}
        copyText={`Total Bill (with ${tipPct}% tip): ${calc.total.toFixed(2)} | Split across ${calc.people} people: ${calc.perPerson.toFixed(2)} per person`}
        copyLabel="Copy Split Breakdown"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Subtotal Bill Amount
          </label>
          <input
            type="number"
            min={0}
            step="any"
            value={billAmount}
            onChange={(e) => setBillAmount(Number(e.target.value) || 0)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Tip / Service Charge (%)
          </label>
          <div className="flex items-center gap-1.5">
            {[0, 5, 10, 15].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTipPct(t)}
                className={`px-2.5 py-2 text-xs font-mono rounded-lg border cursor-pointer ${
                  tipPct === t
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                {t}%
              </button>
            ))}
            <input
              type="number"
              min={0}
              value={tipPct}
              onChange={(e) => setTipPct(Number(e.target.value) || 0)}
              className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Number of People
          </label>
          <input
            type="number"
            min={1}
            value={peopleCount}
            onChange={(e) => setPeopleCount(Math.max(1, Number(e.target.value) || 1))}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono tabular-nums">
        <div className="p-4 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60">
          <div className="text-xs font-sans text-blue-700 dark:text-blue-300">Each Person Pays</div>
          <div className="text-3xl font-bold text-blue-700 dark:text-blue-300 mt-1">
            {calc.perPerson.toFixed(2)}
          </div>
          <div className="text-xs font-sans text-slate-500 mt-1">
            Includes {calc.tipPerPerson.toFixed(2)} tip per person
          </div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-sans text-slate-500">Total Bill (Incl. Tip)</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {calc.total.toFixed(2)}
          </div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-sans text-slate-500">Total Tip Amount</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {calc.tip.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
};

// 30. Freelance Hourly Rate Calculator (/freelance-hourly-rate-calculator)
export const FreelanceHourlyRateCalculatorTool: React.FC = () => {
  const [targetAnnualNet, setTargetAnnualNet] = useState(85000);
  const [overheadAndTaxPct, setOverheadAndTaxPct] = useState(30);
  const [billableWeeks, setBillableWeeks] = useState(46);
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(25);

  const calc = useMemo(() => {
    const net = Math.max(0, targetAnnualNet);
    const bufferPct = Math.min(90, Math.max(0, overheadAndTaxPct));
    const grossNeeded = net / (1 - bufferPct / 100);
    const totalBillableHours = Math.max(1, billableWeeks * billableHoursPerWeek);
    const hourlyRate = grossNeeded / totalBillableHours;
    const dayRate = hourlyRate * 8;
    const monthlyGross = grossNeeded / 12;

    return {
      grossNeeded,
      totalBillableHours,
      hourlyRate,
      dayRate,
      monthlyGross,
    };
  }, [targetAnnualNet, overheadAndTaxPct, billableWeeks, billableHoursPerWeek]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setTargetAnnualNet(120000);
          setOverheadAndTaxPct(32);
          setBillableWeeks(46);
          setBillableHoursPerWeek(28);
        }}
        onClear={() => {
          setTargetAnnualNet(60000);
          setOverheadAndTaxPct(25);
          setBillableWeeks(48);
          setBillableHoursPerWeek(30);
        }}
        copyText={`Recommended Hourly Rate: ${calc.hourlyRate.toFixed(2)}/hr | Day Rate (8h): ${calc.dayRate.toFixed(0)}/day | Annual Gross Target: ${calc.grossNeeded.toFixed(0)}`}
        copyLabel="Copy Freelance Rate"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Desired Annual Take-Home (Net Income)
            </label>
            <input
              type="number"
              min={0}
              value={targetAnnualNet}
              onChange={(e) => setTargetAnnualNet(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Tax & Business Overhead Buffer (%)
            </label>
            <input
              type="number"
              min={0}
              max={85}
              value={overheadAndTaxPct}
              onChange={(e) => setOverheadAndTaxPct(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Working Weeks per Year (Excl. Vacation)
            </label>
            <input
              type="number"
              min={1}
              max={52}
              value={billableWeeks}
              onChange={(e) => setBillableWeeks(Math.min(52, Math.max(1, Number(e.target.value) || 1)))}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Billable Client Hours per Week
            </label>
            <input
              type="number"
              min={1}
              max={80}
              value={billableHoursPerWeek}
              onChange={(e) => setBillableHoursPerWeek(Math.max(1, Number(e.target.value) || 1))}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-3 font-mono tabular-nums">
          <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="text-xs font-sans text-slate-500">Recommended Minimum Hourly Rate</div>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-0.5">
              {calc.hourlyRate.toFixed(2)} <span className="text-sm font-normal">/ hr</span>
            </div>
          </div>

          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Full-Day Rate (8 Billable Hrs):</span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {Math.round(calc.dayRate).toLocaleString()} / day
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Required Annual Gross Revenue:</span>
            <span>{Math.round(calc.grossNeeded).toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Total Billable Hours / Year:</span>
            <span>{calc.totalBillableHours.toLocaleString()} hrs</span>
          </div>
        </div>
      </div>
    </div>
  );
};
