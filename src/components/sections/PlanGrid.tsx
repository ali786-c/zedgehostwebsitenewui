import { useCurrency } from '../../app/currency';
import type { Plan } from '../../content/types';
import { formatPrice } from '../../lib/format';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';

/** Cards quote the plan's own billing period: yearly plans show the yearly price, monthly plans the monthly price, one-time plans show no period. */
function PlanCard({ plan }: { plan: Plan }) {
  const { currency } = useCurrency();
  const amount = plan.price;
  const period =
    plan.billing === 'yearly' ? 'year' : plan.billing === 'monthly' ? 'month' : null;
  const note = plan.note.replace('{price}', formatPrice(plan.price, currency));

  return (
    <article className={`zh-plan${plan.popular ? ' zh-plan--popular' : ''}`}>
      <div className="zh-plan__head">
        <div>
          <h3>{plan.name}</h3>
          <p>{plan.tagline}</p>
        </div>
        {plan.badge && <Badge tone={plan.popular ? 'light' : 'blue'}>{plan.badge}</Badge>}
      </div>

      <p className="zh-plan__price">
        {plan.wasPrice !== undefined && (
          <s className="zh-plan__was">{formatPrice(plan.wasPrice, currency)}</s>
        )}
        {plan.priceLabel !== undefined ? (
          <span className="zh-plan__current">{plan.priceLabel}</span>
        ) : (
          <>
            {plan.pricePrefix !== undefined && (
              <span className="zh-plan__prefix">{plan.pricePrefix}</span>
            )}
            <span className="zh-plan__current">
              {formatPrice(amount, currency)}
              {period !== null && <span>/ {period}</span>}
            </span>
          </>
        )}
      </p>
      <p className="zh-plan__note">{note}</p>

      <div className="zh-plan__cta">
        <Button href={plan.ctaHref} variant={plan.popular ? 'on-dark' : 'primary'} block>
          {plan.ctaLabel ?? 'Buy Now'}
        </Button>
      </div>

      <ul className="zh-plan__specs">
        {plan.specs.map((spec) => (
          <li
            key={`${spec.value}-${spec.label}`}
            className={
              spec.highlight
                ? 'zh-plan__spec--highlight'
                : spec.included === false
                  ? 'zh-plan__spec--excluded'
                  : undefined
            }
          >
            <Icon name={spec.included === false ? 'close' : 'check'} size={15} />
            <span>
              <strong>{spec.value}</strong> {spec.label}
            </span>
          </li>
        ))}
      </ul>

      {plan.more.length > 0 && (
        <details className="zh-plan__more">
          <summary>
            More Features
            <Icon name="chevron-down" size={15} />
          </summary>
          <ul>
            {plan.more.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}

interface PlanGridProps {
  plans: Plan[];
  note?: string;
}

export function PlanGrid({ plans, note }: PlanGridProps) {
  if (plans.length === 0) return null;
  const allYearly = plans.every((plan) => plan.billing === 'yearly');
  const allMonthly = plans.every((plan) => plan.billing === 'monthly');
  const allOneTime = plans.every((plan) => plan.billing === 'one-time');
  const periodLabel = allYearly
    ? 'All prices per year'
    : allMonthly
      ? 'All prices per month'
      : allOneTime
        ? 'One-time prices'
        : 'Prices as billed';

  return (
    <div>
      <div
        className={`zh-plans__toolbar${plans.length === 3 ? ' zh-plans__toolbar--3' : ''}`}
      >
        <p className="zh-plans__period">{periodLabel}</p>
        {note && <p className="zh-plans__note">{note}</p>}
      </div>

      <div
        className={`zh-plans__grid${plans.length === 3 ? ' zh-plans__grid--3' : ''}`}
        data-reveal-group
      >
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </div>
    </div>
  );
}
