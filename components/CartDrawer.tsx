'use client';

import { useState } from 'react';
import { useCart } from '@/lib/cart-context';

const COUPONS: Record<string, number> = {
  GITPULL20: 0.2,
  FIRSTCOMMIT: 0.1,
};

const FREE_SHIP_THRESHOLD = 350;

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, subtotal, toast } = useCart();
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState<string | null>(null);
  const [codeError, setCodeError] = useState(false);

  const discount = applied ? subtotal * COUPONS[applied] : 0;
  const total = Math.max(0, subtotal - discount);
  const shipProgress = Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100);
  const remainingForFreeShip = Math.max(0, FREE_SHIP_THRESHOLD - subtotal);

  function applyCoupon() {
    const normalized = code.trim().toUpperCase();
    if (COUPONS[normalized]) {
      setApplied(normalized);
      setCodeError(false);
    } else {
      setCodeError(true);
      setApplied(null);
    }
  }

  return (
    <>
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-line bg-cardhi px-5 py-3 font-mono text-xs text-wool-50 shadow-card">
          ✓ {toast}
        </div>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={closeCart} aria-hidden />
      )}

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md transform flex-col border-l border-line bg-obsidian transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-lg font-semibold text-wool-50">Your bag</h2>
          <button onClick={closeCart} aria-label="Close bag" className="text-wool-100/60 hover:text-wool-50">
            ✕
          </button>
        </div>

        <div className="border-b border-line px-6 py-4">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-card">
            <div
              className="h-full rounded-full bg-moss transition-all"
              style={{ width: `${shipProgress}%` }}
            />
          </div>
          <p className="mt-2 font-mono text-[0.68rem] text-wool-100/60">
            {remainingForFreeShip > 0
              ? `$${remainingForFreeShip.toFixed(0)} away from free shipping`
              : 'Free shipping unlocked ✓'}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="mt-10 text-center text-sm text-wool-100/50">
              Your bag is empty. No commits staged yet.
            </p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={`${item.id}-${item.colorway}-${item.size}`}
                  className="flex items-start justify-between gap-3 border-b border-line/70 pb-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-wool-50">{item.name}</p>
                    <p className="font-mono text-[0.68rem] text-wool-100/50">
                      {item.colorway} · size {item.size}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.id, item.colorway, item.size, item.qty - 1)}
                        className="h-6 w-6 rounded border border-line text-xs text-wool-100/70 hover:border-wool-100/40"
                      >
                        −
                      </button>
                      <span className="w-5 text-center font-mono text-xs">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.colorway, item.size, item.qty + 1)}
                        className="h-6 w-6 rounded border border-line text-xs text-wool-100/70 hover:border-wool-100/40"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="font-mono text-sm text-wool-50">${(item.price * item.qty).toFixed(0)}</span>
                    <button
                      onClick={() => removeItem(item.id, item.colorway, item.size)}
                      className="font-mono text-[0.65rem] text-wool-100/40 hover:text-amber-thread"
                    >
                      remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-line px-6 py-5">
          <div className="mb-4 flex gap-2">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Coupon code"
              className="flex-1 rounded-lg border border-line bg-card px-3 py-2.5 font-mono text-xs text-wool-50 placeholder:text-wool-100/30 focus:border-indigo-glow"
            />
            <button
              onClick={applyCoupon}
              className="rounded-lg border border-line px-4 py-2.5 font-mono text-xs text-wool-100 hover:border-indigo-glow"
            >
              Apply
            </button>
          </div>
          {codeError && <p className="mb-3 font-mono text-[0.65rem] text-red-400">Invalid code.</p>}
          {applied && (
            <p className="mb-3 font-mono text-[0.65rem] text-moss">
              {applied} applied — {(COUPONS[applied] * 100).toFixed(0)}% off
            </p>
          )}

          <div className="mb-5 space-y-1.5 border-t border-line pt-4">
            <div className="flex justify-between text-xs text-wool-100/60">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(0)}</span>
            </div>
            {applied && (
              <div className="flex justify-between text-xs text-moss">
                <span>Discount</span>
                <span>−${discount.toFixed(0)}</span>
              </div>
            )}
            <div className="flex justify-between pt-1 font-display text-lg font-bold text-wool-50">
              <span>Total</span>
              <span>${total.toFixed(0)}</span>
            </div>
          </div>

          <button
            disabled={items.length === 0}
            className="w-full rounded-full bg-wool-50 py-3.5 font-body text-sm font-semibold text-obsidian transition hover:bg-indigo-glow hover:text-wool-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Commit &amp; checkout →
          </button>
        </div>
      </aside>
    </>
  );
}
