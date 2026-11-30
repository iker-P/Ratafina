import React from 'react';
import { X, Plus, Minus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { CAIXA_FUSTA_IMAGE } from '../data/content';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
  onExploreCatalog: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onCheckout,
  onExploreCatalog,
}) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#07111D]/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-[#FAF9F6] border-l border-[#0B192C] h-full flex flex-col justify-between text-[#0B192C] shadow-2xl">
        
        {/* Drawer Header */}
        <div className="p-6 bg-[#0B192C] text-[#FAF9F6] border-b border-[#C6933A]/30 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-serif font-semibold text-[#FAF9F6] tracking-wide">
              {t.cart.title}
            </h3>
            <p className="text-xs text-[#A8B8CA] mt-0.5">{t.cart.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xs text-[#A8B8CA] hover:text-[#FAF9F6] hover:bg-[#12243B] cursor-pointer"
            aria-label={t.catalog.closeBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <div className="w-14 h-14 rounded-sm bg-[#F1F3F5] border border-[#CBD5E1] flex items-center justify-center text-[#0B192C]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-xs">
                <h4 className="font-serif font-semibold text-lg text-[#0B192C]">
                  {t.cart.emptyTitle}
                </h4>
                <p className="text-xs text-[#415368] leading-relaxed">
                  {t.cart.emptyDesc}
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onExploreCatalog();
                }}
                className="px-5 py-2.5 text-xs font-semibold bg-[#0B192C] text-[#FAF9F6] hover:bg-[#9B1D22] rounded-sm transition-colors cursor-pointer"
              >
                {t.cart.exploreBtn}
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.productId}
                className="p-4 bg-white border border-[#CBD5E1] rounded-sm flex gap-4 items-center"
              >
                <div className="w-16 h-20 bg-[#07111D] rounded-xs overflow-hidden border border-[#CBD5E1] flex items-center justify-center shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`w-auto h-auto max-w-full max-h-full object-contain ${
                      item.image === CAIXA_FUSTA_IMAGE ? '[clip-path:inset(1.5%)] scale-[1.06]' : ''
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <h4 className="text-base font-serif font-semibold text-[#0B192C] truncate">
                    {item.name}
                  </h4>
                  <div className="text-[11px] font-mono text-[#5C6F84]">
                    {item.volume} · <span className="text-[#9B1D22] font-semibold tabular-nums">{item.unitPrice.toFixed(2)} €</span>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-[#CBD5E1] rounded-xs bg-[#F1F3F5]">
                      <button
                        onClick={() => onUpdateQty(item.productId, -1)}
                        className="p-1.5 text-[#415368] hover:text-[#0B192C] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-mono font-semibold tabular-nums text-[#0B192C]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.productId, 1)}
                        className="p-1.5 text-[#415368] hover:text-[#0B192C] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.productId)}
                      className="text-xs text-[#5C6F84] hover:text-[#9B1D22] flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.cart.removeBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#CBD5E1] bg-[#F1F3F5] space-y-4">
            <div className="space-y-1">
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-[#415368] font-medium">{t.cart.subtotalLabel}</span>
                <span className="text-xl font-mono font-semibold text-[#0B192C] tabular-nums">
                  {subtotal.toFixed(2)} €
                </span>
              </div>
              <p className="text-[11px] text-[#5C6F84]">{t.cart.shippingNote}</p>
            </div>

            <div className="space-y-2">
              <button
                onClick={onCheckout}
                className="w-full py-3 px-4 text-xs sm:text-sm font-semibold bg-[#0B192C] hover:bg-[#9B1D22] text-[#FAF9F6] rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{t.cart.checkoutBtn}</span>
                <ArrowRight className="w-4 h-4 text-[#E4BE67]" />
              </button>
              <button
                onClick={onClearCart}
                className="w-full py-2 text-xs text-[#5C6F84] hover:text-[#9B1D22] transition-colors cursor-pointer"
              >
                {t.cart.clearBtn}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
