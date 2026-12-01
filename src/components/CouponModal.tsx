"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Heart,
  Infinity as InfinityIcon,
  Sparkles,
  Ticket,
  X,
} from "lucide-react";
import type { AdventDay } from "@/data/days";
import type { DayProgress } from "@/lib/db";
import { DayIcon } from "@/components/DayIcon";

interface CouponModalProps {
  day: AdventDay | null;
  progress: DayProgress | null;
  isPreview: boolean;
  isRedeeming: boolean;
  onClose: () => void;
  onRedeem: (dayNumber: number) => void;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatDateEs(iso: string | null): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("es-ES", {
      timeZone: "Europe/Madrid",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function CouponModal({
  day,
  progress,
  isPreview,
  isRedeeming,
  onClose,
  onRedeem,
}: CouponModalProps) {
  useEffect(() => {
    if (!day) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [day, onClose]);

  const isRedeemed = Boolean(progress?.is_redeemed);

  return (
    <AnimatePresence>
      {day && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2d1b22]/65 p-4 backdrop-blur-md sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative my-auto w-full max-w-[640px] overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-10px_rgba(40,10,20,0.4),0_0_0_1px_rgba(212,175,55,0.45)]"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", duration: 0.42, bounce: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dashed Golden Inner Border */}
            <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-dashed border-[#d4af37]/50" />

            {/* Ticket Notches */}
            <div className="pointer-events-none absolute -left-3.5 top-[220px] hidden size-7 rounded-full bg-[#2d1b22]/70 shadow-inner sm:block" />
            <div className="pointer-events-none absolute -right-3.5 top-[220px] hidden size-7 rounded-full bg-[#2d1b22]/70 shadow-inner sm:block" />

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar modal de sorpresa"
              className="absolute right-4 top-4 z-10 flex size-8 items-center justify-center rounded-xl bg-[#fbf1f2] text-[#6c0029] transition hover:bg-[#f5eced]"
            >
              <X className="size-4" />
            </button>

            {/* Header */}
            <div className="flex flex-col items-center px-6 pb-4 pt-7 text-center sm:px-10">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-xl border border-[#ddbfc3]/40 bg-[#fbf1f2] px-4 py-1">
                <Sparkles className="size-3.5 text-[#cca830]" />
                <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#6c0029]">
                  Sorpresa del Día {pad2(day.day)} · Adviento de Amor
                </span>
                <Sparkles className="size-3.5 text-[#cca830]" />
              </div>

              <div className="mb-3 flex size-14 items-center justify-center rounded-xl border border-[#d4af37]/40 bg-[#f5eced] text-[#6c0029] shadow-xs">
                <DayIcon icon={day.icon} className="size-7" />
              </div>

              <h2 className="mb-2 font-serif text-2xl font-bold tracking-tight text-[#6c0029] sm:text-4xl sm:leading-[44px]">
                {day.title}
              </h2>

              {day.specialLabel && (
                <span className="mb-1 inline-block rounded-full bg-[#ffe088] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#241a00]">
                  Especial {day.specialLabel}
                </span>
              )}

              {/* Ornamental Divider */}
              <div className="mt-2 flex items-center justify-center gap-2 opacity-85">
                <span className="text-[11px] text-[#d4af37]">✦</span>
                <div className="h-px w-16 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
                <span className="text-[13px] text-[#d4af37]">✦</span>
                <div className="h-px w-16 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
                <span className="text-[11px] text-[#d4af37]">✦</span>
              </div>
            </div>

            {/* Body: Postal Letter + Ticket Details */}
            <div className="flex flex-col gap-4 px-6 pb-5 sm:px-10">
              <div className="relative rounded border border-[#ddbfc3]/30 bg-[#fbf1f2]/70 p-5 sm:p-6">
                {/* Postal Stamp */}
                <div className="absolute right-3 top-3 rotate-3 rounded-xs border border-dashed border-[#6c0029]/40 bg-white px-2 py-1.5 text-center shadow-2xs">
                  <p className="text-[9px] uppercase tracking-tighter text-[#6c0029]">
                    CORREO
                  </p>
                  <Heart className="mx-auto my-0.5 size-3.5 fill-[#6c0029] text-[#6c0029]" />
                  <p className="font-mono text-[8px] text-[#cca830]">
                    {pad2(day.day)}.12
                  </p>
                </div>

                <p className="pr-14 font-serif text-base italic leading-7 text-[#1e1b1c] sm:text-lg">
                  “{day.description}”
                </p>

                <p className="mt-4 text-right font-serif text-xl font-bold text-[#6c0029] sm:text-2xl">
                  Siempre tuyo, con amor ♡
                </p>
              </div>

              {/* Ticket Specs */}
              <div className="grid grid-cols-1 gap-3 rounded border border-[#ddbfc3]/40 bg-[#f6ede8] p-4 sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <Ticket className="size-4 shrink-0 text-[#456553]" />
                  <div>
                    <p className="text-[12px] font-semibold text-[#1e1b1c]">
                      Válido por:
                    </p>
                    <p className="text-[12px] font-medium text-[#456553]">
                      {day.validFor}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="size-4 shrink-0 text-[#735c00]" />
                  <div>
                    <p className="text-[12px] font-semibold text-[#1e1b1c]">
                      Coste:
                    </p>
                    <p className="text-[12px] font-medium text-[#735c00]">
                      0€ (100% amor)
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <InfinityIcon className="size-4 shrink-0 text-[#564145]" />
                  <div>
                    <p className="text-[12px] font-semibold text-[#1e1b1c]">
                      Caducidad:
                    </p>
                    <p className="text-[12px] font-medium text-[#564145]">
                      Para siempre
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Redemption Section */}
            <div className="border-t border-[#d4af37]/30 bg-[#f5eced] px-6 py-5 sm:px-10">
              {isRedeemed ? (
                <div className="flex flex-col items-center justify-between gap-3 rounded border border-[#456553]/30 bg-[#c4e8d1]/35 px-4 py-3 sm:flex-row">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="size-5 shrink-0 text-[#456553]" />
                    <div>
                      <p className="text-sm font-bold text-[#1b3b2b]">
                        ¡Cupón canjeado! ❤️
                      </p>
                      {progress?.redeemed_at && (
                        <p className="text-xs text-[#456553]">
                          Canjeado el {formatDateEs(progress.redeemed_at)}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-sm bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#456553] shadow-xs transition hover:bg-[#fbf1f2]"
                  >
                    Cerrar
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      disabled={isRedeeming}
                      onClick={() => onRedeem(day.day)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#d4af37]/30 bg-[#1b3b2b] px-5 py-3 text-sm font-semibold uppercase tracking-[0.7px] text-[#fdf8f5] shadow-[0_4px_8px_rgba(27,59,43,0.3)] transition hover:bg-[#254e39] disabled:opacity-60"
                    >
                      <CheckCircle2 className="size-4 text-[#c4e8d1]" />
                      <span>
                        {isRedeeming ? "Guardando..." : "¡Cupón canjeado!"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#ddbfc3] bg-white px-5 py-3 text-sm font-semibold text-[#6c0029] transition hover:bg-[#fbf1f2]"
                    >
                      <Clock className="size-4" />
                      <span>Canjear luego</span>
                    </button>
                  </div>
                  {isPreview && (
                    <p className="text-center text-[11px] font-medium text-[#897174]">
                      Modo preview activo: los cambios se muestran en pantalla pero no se guardan en Turso.
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
