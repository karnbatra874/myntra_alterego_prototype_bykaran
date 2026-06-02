import { useMemo, useState } from 'react';
import {
  CART_ITEMS,
  cartSubtotal,
  RETURN_STATS,
  REV_BANNER_BEFORE,
} from '../data/cart';
import { useAlterEgo } from '../context/AlterEgoContext';
import { useVibeSelection } from '../hooks/useVibeSelection';
import { formatInr } from '../utils/formatInr';

export function CartPage() {
  const { event } = useAlterEgo();
  const { selectedVibe } = useVibeSelection();
  const [ordered, setOrdered] = useState(false);
  const eventLabel = event.title || 'Your event';

  const subtotal = useMemo(() => cartSubtotal(CART_ITEMS), []);
  const inStockCount = CART_ITEMS.filter((i) => i.stockStatus !== 'out_of_stock').length;

  if (ordered) {
    return (
      <div className="screen active">
        <div className="ae-cart-header">
          <div className="ae-cart-title">ORDER CONFIRMED</div>
          <div className="ae-cart-sub">
            {inStockCount} items · {selectedVibe.name} · {eventLabel}
          </div>
        </div>
        <div className="ae-cart-body ae-order-success">
          <div className="ae-order-success-icon">✓</div>
          <p className="ae-order-success-title">Look secured</p>
          <p className="ae-order-success-meta">
            Total {formatInr(subtotal)} · Express delivery in 2–3 days
          </p>
          <button
            type="button"
            className="ae-place-btn"
            onClick={() => setOrdered(false)}
          >
            ← Back to cart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen active">
      <div className="ae-cart-header">
        <div className="ae-cart-title">COMPLETE THE LOOK</div>
        <div className="ae-cart-sub">
          {CART_ITEMS.length} items · {selectedVibe.name} {eventLabel} Build · All sized by AI
        </div>
      </div>
      <div className="ae-rev-banner">
        <div className="ae-rev-numbers">
          <div className="ae-rev-before">
            Avg Myntra order: {formatInr(REV_BANNER_BEFORE)}
          </div>
          <div className="ae-rev-after">{formatInr(subtotal)}</div>
          <div className="ae-rev-label">
            AlterEgo avg outfit value — {(subtotal / REV_BANNER_BEFORE).toFixed(1)}× uplift
          </div>
        </div>
        <div className="ae-rev-arrow">→</div>
      </div>
      <div className="ae-cart-body">
        {CART_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`ae-cart-item${item.stockStatus === 'out_of_stock' ? ' out-of-stock' : ''}`}
          >
            <div className="ae-cart-img">{item.emoji}</div>
            <div className="ae-cart-info">
              <div className="ae-cart-brand">{item.brand}</div>
              <div className="ae-cart-name">{item.name}</div>
              <div className="ae-cart-size">{item.size}</div>
              {item.stockStatus === 'out_of_stock' ? (
                <div className="ae-stock-finding">
                  Finding alternative… {item.substituteName}
                </div>
              ) : (
                <div className="ae-cart-size-ai">
                  {item.sizeAi}
                  {item.stockStatus === 'low_stock' ? ' · Low stock' : ''}
                </div>
              )}
            </div>
            <div className="ae-cart-price">
              {item.stockStatus === 'out_of_stock' ? '—' : formatInr(item.price)}
            </div>
          </div>
        ))}
        <div className="ae-cart-summary">
          <div className="ae-cart-row">
            <span>Subtotal ({inStockCount} items)</span>
            <span>{formatInr(subtotal)}</span>
          </div>
          <div className="ae-cart-row">
            <span>Delivery</span>
            <span className="delivery-free">Free</span>
          </div>
          <div className="ae-cart-row total">
            <span>Total</span>
            <span>{formatInr(subtotal)}</span>
          </div>
        </div>
        <div className="ae-return-block">
          <div className="ae-return-label">AI sizing impact on returns</div>
          <div className="ae-return-row">
            <span className="return-stat-label">Expected return rate</span>
            <span className="ae-return-good">{RETURN_STATS.returnRate}</span>
          </div>
          <div className="ae-return-row ae-return-row-spaced">
            <span className="return-stat-label">Operational cost saved</span>
            <span className="return-stat-value">{RETURN_STATS.costSaved}</span>
          </div>
        </div>
        <button
          type="button"
          className="ae-place-btn"
          onClick={() => setOrdered(true)}
        >
          PLACE ORDER — {formatInr(subtotal)} →
        </button>
        <div className="ae-secured">
          🔒 Secured · Express delivery · Easy returns
        </div>
      </div>
    </div>
  );
}
