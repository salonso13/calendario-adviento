"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Clock, Lock, Sparkles, X } from "lucide-react";
import type { AdventDay } from "@/data/days";
import { formatCountdownToDay } from "@/lib/date";

interface LockedDayModalProps {
  day: AdventDay | null;
  onClose: () => void;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function LockedDayModal({ day, onClose }: LockedDayModalProps) {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (!day) return;
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [day]);

  const countdown = day
    ? formatCountdownToDay(day.day, nowMs)
    : { days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };

  useEffect(() => {
    if (!day) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [day, onClose]);

  return (
    <AnimatePresence>
      {day && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2d1b22]/65 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative my-8 w-full max-w-[468px]"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Ribbon Pin */}
            <div className="pointer-events-none absolute -top-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center">
              <div className="flex size-8 items-center justify-center rounded-xl bg-[#8b1e3f] text-white shadow-md">
                <Sparkles className="size-4 text-[#ffe088]" />
              </div>
              <div className="h-2 w-12 bg-gradient-to-r from-transparent via-[#8b1e3f]/60 to-transparent" />
            </div>

            <div className="relative overflow-hidden rounded-xl bg-white p-6 pt-10 shadow-2xl sm:p-10">
              {/* Corner Vignette Accents */}
              <div className="pointer-events-none absolute left-3 top-3 size-4 rounded-xl bg-[#e9c349]/20" />
              <div className="pointer-events-none absolute right-3 top-3 size-4 rounded-xl bg-[#e9c349]/20" />
              <div className="pointer-events-none absolute bottom-3 left-3 size-4 rounded-xl bg-[#e9c349]/20" />
              <div className="pointer-events-none absolute bottom-3 right-3 size-4 rounded-xl bg-[#e9c349]/20" />

              {/* Close button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar modal"
                className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-xl bg-[#fbf1f2] text-[#6c0029] transition hover:bg-[#f5eced]"
              >
                <X className="size-4" />
              </button>

              <div className="flex flex-col items-center text-center">
                {/* Upper Festive Tag */}
                <div className="mb-6 inline-flex items-center gap-1.5 rounded-sm bg-[#fbf1f2] px-4 py-1 shadow-xs">
                  <Sparkles className="size-3.5 text-[#8b1e3f]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.55px] text-[#8b1e3f]">
                    Día {pad2(day.day)} de diciembre · Día bloqueado
                  </span>
                </div>

                {/* Vintage Lock Pod */}
                <div className="relative mb-5 flex size-24 items-center justify-center">
                  <Sparkles className="absolute -top-1 left-2 size-5 text-[#cca830]" />
                  <Sparkles className="absolute bottom-2 right-2 size-4 text-[#cca830]" />
                  <div className="relative flex size-20 items-center justify-center rounded-xl bg-[#fbf1f2] shadow-[0_12px_32px_-4px_rgba(212,175,55,0.28)]">
                    <div className="flex size-16 items-center justify-center rounded-xl bg-gradient-to-br from-[#8b1e3f] to-[#6c0029] text-white shadow-inner">
                      <Lock className="size-8" />
                    </div>
                    <span className="absolute -bottom-1 -right-1 rounded-xl bg-[#6c0029] px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                      {pad2(day.day)}
                    </span>
                  </div>
                </div>

                {/* Headline */}
                <h2 className="mb-2 font-serif text-2xl font-bold tracking-tight text-[#6c0029]">
                  ¡Curiosa! Aún no toca abrir este día ✨
                </h2>

                <p className="mb-6 max-w-[360px] text-[15px] leading-6 text-[#564145]">
                  Esta sorpresa está guardada bajo llave para mantener la magia intacta. Se desbloqueará automáticamente el{" "}
                  <span className="font-semibold text-[#6c0029]">
                    {day.day} de diciembre
                  </span>{" "}
                  a las 00:00h (hora de España).
                </p>

                {/* Countdown Ticket Box */}
                <div className="mb-6 w-full rounded bg-[#f5eced] p-4 shadow-xs">
                  <div className="mb-2.5 flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[1.1px] text-[#456553]">
                    <Clock className="size-3.5" />
                    <span>Cuenta atrás de la ilusión</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: "Días", value: pad2(countdown.days) },
                      { label: "Horas", value: pad2(countdown.hours) },
                      { label: "Min", value: pad2(countdown.minutes) },
                      { label: "Seg", value: pad2(countdown.seconds) },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="flex flex-col items-center rounded-sm bg-white px-2 py-2 shadow-xs"
                      >
                        <span className="font-serif text-2xl font-bold leading-8 tracking-wide text-[#6c0029] sm:text-3xl">
                          {unit.value}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.88px] text-[#897174]">
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mysterious Teaser Note */}
                <div className="mb-6 flex w-full items-center gap-3 rounded bg-[#c4e8d1]/30 p-3 text-left">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#456553] text-white">
                    <Sparkles className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.55px] text-[#456553]">
                      Pequeña pista íntima
                    </p>
                    <p className="text-[13px] font-medium italic leading-5 text-[#564145]">
                      «{day.hint}»
                    </p>
                  </div>
                </div>

                {/* Back button */}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#8b1e3f] px-4 py-2.5 text-sm font-semibold uppercase tracking-[0.7px] text-white shadow-md transition hover:bg-[#6c0029]"
                >
                  <ArrowLeft className="size-4" />
                  <span>Volver al calendario de Adviento</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
