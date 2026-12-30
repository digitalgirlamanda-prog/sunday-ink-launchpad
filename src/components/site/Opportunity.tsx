import { useState } from "react";
import { estimate } from "@/lib/estimate";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
export function Opportunity() {
  const [calls, setCalls] = useState(5),
    [value, setValue] = useState(300),
    [rate, setRate] = useState(20);
  const { monthly, annual } = estimate(calls, value, rate);
  const fields = [
    {
      label: "Missed calls per week",
      amount: calls,
      max: 100,
      step: 1,
      change: setCalls,
      display: String(calls),
    },
    {
      label: "Average customer value",
      amount: value,
      max: 5000,
      step: 25,
      change: setValue,
      display: money.format(value),
    },
    {
      label: "Estimated conversion rate",
      amount: rate,
      max: 100,
      step: 1,
      change: setRate,
      display: rate + "%",
    },
  ];
  return (
    <section id="calculator" className="opportunity">
      <div>
        <small>Revenue calculator · USD</small>
        <h2>
          What is <i>silence</i> costing your business?
        </h2>
        {fields.map(({ label, amount, max, step, change, display }, i) => (
          <div className="slider" key={label}>
            <label htmlFor={"assumption-" + i}>
              {label}
              <strong>{display}</strong>
            </label>
            <input
              id={"assumption-" + i}
              aria-valuetext={display}
              type="range"
              min="0"
              max={max}
              step={step}
              value={amount}
              onChange={(e) => change(e.target.valueAsNumber)}
            />
          </div>
        ))}
      </div>
      <div className="forecast">
        <div aria-live="polite" aria-atomic="true">
          <small>Estimated monthly opportunity</small>
          <strong>{money.format(monthly)}</strong>
          <small>Estimated annual opportunity</small>
          <strong>{money.format(annual)}</strong>
        </div>
        <p>
          Weekly missed calls × customer value × conversion rate × 52 weeks. Monthly estimates
          divide that total by 12.
        </p>
        <p>
          Illustrative estimates only. Some callers may try again. Actual revenue depends on
          bookings and completed sales.
        </p>
        <Button variant="signature" size="signature" className="pill" asChild>
          <a href="#start">
            Discuss my numbers <ArrowUpRight />
          </a>
        </Button>
      </div>
    </section>
  );
}
