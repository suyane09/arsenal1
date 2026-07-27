import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { WHATSAPP_NUMBER, formatBRL } from "@/lib/config";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    incQty,
    decQty,
    clear,
    totalCount,
    totalPrice,
  } = useCart();
  const [sending, setSending] = useState(false);

  const sendWhatsApp = () => {
    if (!items.length) return;
    setSending(true);
    let msg = `*Arsenal do Manto — Novo Pedido*\n\n`;
    items.forEach((it, i) => {
      msg += `${i + 1}. *${it.name}*\n`;
      msg += `   Tamanho: ${it.size}\n`;
      if (it.customName)
        msg += `   Personalização: ${it.customName}${
          it.customNumber ? " · Nº " + it.customNumber : ""
        }\n`;
      msg += `   Qtd: ${it.qty} × ${formatBRL(it.price)} = ${formatBRL(
        it.qty * it.price
      )}\n\n`;
    });
    msg += `*Total: ${formatBRL(totalPrice)}*`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
    setSending(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.35 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-card"
          >
            <header className="flex items-center justify-between border-b border-border p-5">
              <div>
                <p className="font-heading text-lg uppercase tracking-wide text-white">
                  Pedido Tático
                </p>
                <p className="text-xs text-muted-foreground">
                  {totalCount} {totalCount === 1 ? "item" : "itens"}
                </p>
              </div>
              <button
                onClick={closeCart}
                className="rounded-full p-2 text-white hover:bg-muted"
                aria-label="Fechar"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-muted-foreground">
                  <ShoppingBag className="h-12 w-12 opacity-30" />
                  <p className="text-sm">
                    Seu pedido está vazio.
                    <br />
                    Adicione um Manto para começar.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((it) => (
                    <li
                      key={it.key}
                      className="flex gap-3 rounded-lg border border-border bg-background p-3"
                    >
                      <img
                        src={it.image}
                        alt={it.name}
                        className="h-20 w-16 rounded-md object-cover"
                      />
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <p className="text-sm font-bold text-white">
                            {it.name}
                          </p>
                          <button
                            onClick={() => removeItem(it.key)}
                            className="text-muted-foreground hover:text-destructive"
                            aria-label="Remover"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Tam: {it.size}
                          {it.customName
                            ? ` · ${it.customName}${
                                it.customNumber ? " #" + it.customNumber : ""
                              }`
                            : ""}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => decQty(it.key)}
                              className="rounded border border-border p-1 text-white hover:border-neon"
                              aria-label="Diminuir"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-sm text-white">
                              {it.qty}
                            </span>
                            <button
                              onClick={() => incQty(it.key)}
                              className="rounded border border-border p-1 text-white hover:border-neon"
                              aria-label="Aumentar"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-neon">
                            {formatBRL(it.qty * it.price)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-border p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm uppercase tracking-wider text-muted-foreground">
                    Total
                  </span>
                  <span className="font-heading text-2xl tracking-wide text-white">
                    {formatBRL(totalPrice)}
                  </span>
                </div>
                <button
                  onClick={sendWhatsApp}
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-neon py-4 font-black uppercase tracking-wide text-black transition-transform hover:scale-[1.01] active:scale-95 disabled:opacity-60"
                >
                  <MessageCircle className="h-5 w-5" />
                  Solicitar via WhatsApp
                </button>
                <button
                  onClick={clear}
                  className="mt-2 w-full text-center text-xs uppercase tracking-wider text-muted-foreground hover:text-destructive"
                >
                  Limpar pedido
                </button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}