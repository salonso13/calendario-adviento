"use client";

import { useMemo, useState, useTransition } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Eye,
  Gift,
  Heart,
  Lock,
  Sparkles,
  Ticket,
} from "lucide-react";
import type { AdventDay } from "@/data/days";
import type { DayProgress } from "@/lib/db";
import { openDayAction, redeemDayAction } from "@/app/actions";
import { DayIcon } from "@/components/DayIcon";
import { CouponModal } from "@/components/CouponModal";
import { LockedDayModal } from "@/components/LockedDayModal";

type FilterTab = "todos" | "disponibles" | "canjeados";

type CardVisualState =
  | "locked"
  | "available_today"
  | "available_overdue"
  | "opened_pending"
  | "redeemed";

interface AdventCalendarProps {
  days: AdventDay[];
  initialProgress: DayProgress[];
  madridMonth: number;
  madridDay: number;
  isPreview: boolean;
  previewKey?: string;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function AdventCalendar({
  days,
  initialProgress,
  madridMonth,
  madridDay,
  isPreview,
  previewKey,
}: AdventCalendarProps) {
  const [progressList, setProgressList] =
    useState<DayProgress[]>(initialProgress);
  const [activeTab, setActiveTab] = useState<FilterTab>("todos");
  const [selectedOpenDay, setSelectedOpenDay] = useState<AdventDay | null>(
    null
  );
  const [selectedLockedDay, setSelectedLockedDay] = useState<AdventDay | null>(
    null
  );
  const [isPending, startTransition] = useTransition();

  const progressMap = useMemo(() => {
    const map = new Map<number, DayProgress>();
    for (const p of progressList) {
      map.set(p.day_number, p);
    }
    return map;
  }, [progressList]);

  const getCardState = (dayNumber: number): CardVisualState => {
    const prog = progressMap.get(dayNumber);
    if (prog?.is_redeemed) return "redeemed";
    if (prog?.is_opened) return "opened_pending";

    const unlockedByDate = madridMonth === 12 && madridDay >= dayNumber;
    if (!unlockedByDate && !isPreview) {
      return "locked";
    }

    if (madridMonth === 12 && madridDay === dayNumber) {
      return "available_today";
    }

    return unlockedByDate ? "available_overdue" : "available_today";
  };

  const stats = useMemo(() => {
    const opened = progressList.filter((p) => p.is_opened).length;
    const redeemed = progressList.filter((p) => p.is_redeemed).length;
    const pendingRedeem = progressList.filter(
      (p) => p.is_opened && !p.is_redeemed
    ).length;
    const availableCount = days.filter((d) => {
      const state = getCardState(d.day);
      return (
        state === "available_today" ||
        state === "available_overdue" ||
        state === "opened_pending"
      );
    }).length;

    return { opened, redeemed, pendingRedeem, availableCount };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progressList, days, madridMonth, madridDay, isPreview]);

  const filteredDays = useMemo(() => {
    if (activeTab === "todos") return days;
    if (activeTab === "canjeados") {
      return days.filter((d) => progressMap.get(d.day)?.is_redeemed);
    }
    // "disponibles": available to open now OR opened & pending redemption
    return days.filter((d) => {
      const state = getCardState(d.day);
      return (
        state === "available_today" ||
        state === "available_overdue" ||
        state === "opened_pending"
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, days, progressMap, madridMonth, madridDay, isPreview]);

  const handleCardClick = (day: AdventDay) => {
    const state = getCardState(day.day);
    if (state === "locked") {
      setSelectedLockedDay(day);
      return;
    }

    setSelectedOpenDay(day);

    const existing = progressMap.get(day.day);
    if (!existing?.is_opened) {
      const optimisticIso = new Date().toISOString();
      setProgressList((prev) =>
        prev.map((p) =>
          p.day_number === day.day
            ? { ...p, is_opened: true, opened_at: optimisticIso }
            : p
        )
      );

      startTransition(async () => {
        await openDayAction(day.day, previewKey);
      });
    }
  };

  const handleRedeem = (dayNumber: number) => {
    const optimisticIso = new Date().toISOString();
    setProgressList((prev) =>
      prev.map((p) =>
        p.day_number === dayNumber
          ? {
              ...p,
              is_opened: true,
              opened_at: p.opened_at ?? optimisticIso,
              is_redeemed: true,
              redeemed_at: optimisticIso,
            }
          : p
      )
    );

    startTransition(async () => {
      await redeemDayAction(dayNumber, previewKey);
    });
  };

  const progressPct = Math.round((stats.opened / 31) * 100);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#fff8f8]">
      {/* Subtle Ambient Glow Orbs */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-0 flex justify-center overflow-hidden">
        <div className="h-96 w-96 -translate-x-24 -translate-y-12 rounded-full bg-[#ffd9de]/35 blur-3xl" />
        <div className="h-80 w-80 translate-x-24 translate-y-24 rounded-full bg-[#ffe088]/25 blur-3xl" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#ddbfc3]/25 bg-[#fdf8f5]/95 shadow-[0_1px_8px_rgba(212,175,55,0.12)] backdrop-blur-md">
        <div className="mx-auto flex max-w-[1140px] items-center justify-between px-4 py-3.5 sm:px-8">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-xl font-bold tracking-tight text-[#6c0029] sm:text-2xl">
                Nuestro Diciembre
              </span>
              <span className="text-sm text-[#cca830]">✨</span>
            </div>
            <span className="mt-0.5 inline-block w-fit rounded-xs bg-[#c4e8d1]/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[1px] text-[#456553]">
              1 — 31 de diciembre · Edición especial para ti
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {isPreview && (
              <span className="inline-flex items-center gap-1 rounded-xl bg-[#ffe088] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#241a00] shadow-xs">
                <Eye className="size-3.5" />
                Preview
              </span>
            )}
            <div className="hidden items-center gap-1.5 rounded-xl bg-[#6c0029] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm sm:inline-flex">
              <Heart className="size-3.5 fill-white" />
              <span>31 Sorpresas con amor</span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-[1140px] flex-1 px-4 pb-16 pt-8 sm:px-8 sm:pt-10">
        {/* 1. Hero Compacto & Barra de Progreso Romántica */}
        <section className="mb-10 flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-xl border border-[#cca830]/40 bg-[#fbf1f2] px-4 py-1 shadow-2xs">
            <Sparkles className="size-3.5 text-[#cca830]" />
            <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#cca830]">
              1 — 31 de diciembre · Edición íntima
            </span>
            <Sparkles className="size-3.5 text-[#cca830]" />
          </div>

          <h1 className="mb-2 font-serif text-4xl font-bold tracking-tight text-[#6c0029] sm:text-[56px] sm:leading-[64px]">
            Nuestro Diciembre
          </h1>
          <p className="mb-6 max-w-[540px] text-sm italic leading-6 text-[#564145] sm:text-lg sm:leading-7">
            31 pequeños motivos, planes mimados y promesas pensadas solo para ti.
          </p>

          {/* Romantic Progress Bar Card */}
          <div className="w-full max-w-[672px] rounded-lg border border-[#ddbfc3]/30 bg-white p-5 text-left shadow-sm sm:p-6">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Gift className="size-4 text-[#6c0029]" />
                <span className="text-sm font-semibold tracking-wide text-[#1e1b1c]">
                  Progreso del Adviento
                </span>
              </div>
              <span className="rounded-xl bg-[#c4e8d1]/35 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.55px] text-[#456553]">
                {stats.opened} de 31 sorpresas descubiertas
              </span>
            </div>

            {/* Progress Gauge */}
            <div className="mb-3 h-3 w-full overflow-hidden rounded-xl bg-[#e9e0e1] p-0.5">
              <motion.div
                className="h-full rounded-xl bg-gradient-to-r from-[#cca830] via-[#8b1e3f] to-[#6c0029]"
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(progressPct, stats.opened > 0 ? 4 : 0)}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>

            {/* Metric Badges & Info */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ddbfc3]/20 pt-3 text-[13px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block size-2 rounded-full bg-[#456553]" />
                <span className="font-semibold text-[#456553]">
                  {stats.redeemed} cupones canjeados ❤️
                </span>
                <span className="text-[#897174]">·</span>
                <span className="font-medium text-[#cca830]">
                  {stats.pendingRedeem} listos para canjear
                </span>
              </div>
              <span className="font-medium text-[#6c0029]">
                {madridMonth === 12
                  ? `Día de hoy: ${madridDay} de Dic`
                  : "Esperando diciembre"}
              </span>
            </div>

            {/* Quick Filter Toggles */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setActiveTab("todos")}
                className={`rounded-xl px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.88px] transition ${
                  activeTab === "todos"
                    ? "bg-[#8b1e3f] text-white shadow-xs"
                    : "bg-[#f5eced] text-[#564145] hover:bg-[#efe6e7]"
                }`}
              >
                Todos (31)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("disponibles")}
                className={`rounded-xl px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.88px] transition ${
                  activeTab === "disponibles"
                    ? "bg-[#8b1e3f] text-white shadow-xs"
                    : "bg-[#f5eced] text-[#564145] hover:bg-[#efe6e7]"
                }`}
              >
                Disponibles ({stats.availableCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("canjeados")}
                className={`rounded-xl px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.88px] transition ${
                  activeTab === "canjeados"
                    ? "bg-[#8b1e3f] text-white shadow-xs"
                    : "bg-[#f5eced] text-[#564145] hover:bg-[#efe6e7]"
                }`}
              >
                Canjeados ({stats.redeemed})
              </button>
            </div>
          </div>
        </section>

        {/* 2. Cuadrícula del Calendario (31 Días Bento Grid) */}
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3 px-1">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#6c0029]">
                Las 31 Puertas del Adviento
              </h2>
              <p className="text-[13px] font-medium text-[#564145]">
                Toca cualquier tarjeta para descubrir tu cupón o rememorar la cita.
              </p>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-wider text-[#897174]">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#456553]" />
                Abierto
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#8b1e3f]" />
                Hoy
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#e9e0e1]" />
                Por llegar
              </span>
            </div>
          </div>

          {filteredDays.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#ddbfc3] bg-white/80 p-10 text-center">
              <p className="font-serif text-lg font-bold text-[#6c0029]">
                Todavía no hay tarjetas en esta vista
              </p>
              <p className="mt-1 text-sm text-[#564145]">
                Prueba cambiando de pestaña para ver todas las puertas de diciembre.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-7">
              {filteredDays.map((day) => {
                const state = getCardState(day.day);
                const isProminent =
                  day.day === 24 || day.day === 25 || day.day === 31;
                const spanClass =
                  isProminent && activeTab === "todos" ? "sm:col-span-2" : "";

                if (state === "locked") {
                  return (
                    <motion.button
                      key={day.day}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleCardClick(day)}
                      className={`${spanClass} flex min-h-[136px] flex-col items-center justify-between rounded border border-dashed border-[#ddbfc3]/60 bg-[#fbf1f2]/75 p-3 text-center opacity-85 transition hover:opacity-100`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.88px] text-[#897174]">
                          {pad2(day.day)} DIC
                        </span>
                        {day.specialLabel && (
                          <span className="rounded-xs bg-[#efe6e7] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#897174]">
                            {day.specialLabel}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col items-center gap-1">
                        <span className="font-serif text-3xl font-bold text-[#897174]">
                          {pad2(day.day)}
                        </span>
                        <Lock className="size-4 text-[#897174]/80" />
                      </div>

                      <span className="text-[11px] font-medium italic text-[#897174]">
                        Próximamente
                      </span>
                    </motion.button>
                  );
                }

                if (state === "available_today") {
                  return (
                    <motion.button
                      key={day.day}
                      type="button"
                      whileHover={{ y: -3, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleCardClick(day)}
                      className={`${spanClass} card-today-glow flex min-h-[136px] cursor-pointer flex-col items-center justify-between rounded bg-white p-3 text-center transition`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="rounded-xs bg-[#ffe088] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#241a00]">
                          ¡Abrir hoy!
                        </span>
                        <Sparkles className="size-4 text-[#cca830]" />
                      </div>

                      <div className="flex flex-col items-center gap-1">
                        <span className="font-serif text-3xl font-bold text-[#8b1e3f]">
                          {pad2(day.day)}
                        </span>
                        <DayIcon
                          icon={day.icon}
                          className="size-5 text-[#8b1e3f]"
                        />
                      </div>

                      <span className="text-[10px] font-bold uppercase tracking-[0.55px] text-[#6c0029]">
                        Toca para abrir ✨
                      </span>
                    </motion.button>
                  );
                }

                if (state === "available_overdue") {
                  return (
                    <motion.button
                      key={day.day}
                      type="button"
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleCardClick(day)}
                      className={`${spanClass} flex min-h-[136px] cursor-pointer flex-col items-center justify-between rounded border-2 border-[#456553]/35 bg-[#c4e8d1]/20 p-3 text-center shadow-xs transition hover:border-[#456553]/70`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="rounded-xs bg-[#456553] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-white">
                          Esperándote
                        </span>
                        <Sparkles className="size-3.5 text-[#456553]" />
                      </div>

                      <div className="flex flex-col items-center gap-1">
                        <span className="font-serif text-3xl font-bold text-[#456553]">
                          {pad2(day.day)}
                        </span>
                        <DayIcon
                          icon={day.icon}
                          className="size-5 text-[#456553]"
                        />
                      </div>

                      <span className="text-[11px] font-medium italic text-[#456553]">
                        Aún puedes abrirlo
                      </span>
                    </motion.button>
                  );
                }

                // Opened (either pending redemption or redeemed)
                const isRedeemed = state === "redeemed";
                return (
                  <motion.button
                    key={day.day}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCardClick(day)}
                    className={`${spanClass} flex min-h-[136px] cursor-pointer flex-col justify-between rounded border border-[#ddbfc3]/40 bg-[#fbf1f2] p-3 text-left shadow-2xs transition hover:border-[#8b1e3f]/40`}
                  >
                    <div className="flex w-full items-center justify-between gap-1">
                      <span className="font-serif text-2xl font-semibold text-[#564145]/80">
                        {pad2(day.day)}
                      </span>
                      {isRedeemed ? (
                        <span className="rounded-xs bg-[#c4e8d1]/50 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#456553]">
                          Canjeado
                        </span>
                      ) : (
                        <span className="rounded-xs bg-[#ffe088]/70 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#735c00]">
                          Por canjear
                        </span>
                      )}
                    </div>

                    <div className="my-1.5 flex flex-col items-center gap-1.5 text-center">
                      <DayIcon
                        icon={day.icon}
                        className="size-5 text-[#6c0029]"
                      />
                      <p className="line-clamp-2 text-[12px] font-medium leading-4 text-[#1e1b1c]">
                        {day.title}
                      </p>
                    </div>

                    <div className="flex w-full items-center justify-end">
                      {isRedeemed ? (
                        <CheckCircle2 className="size-4 text-[#456553]" />
                      ) : (
                        <Ticket className="size-4 text-[#cca830]" />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Clean Ornamental Footer (no external placeholder images) */}
      <footer className="border-t border-[#ddbfc3]/30 bg-[#faf0f2] px-4 py-10 text-center">
        <div className="mx-auto flex max-w-[672px] flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-[#cca830]">
            <Sparkles className="size-4" />
            <div className="h-px w-12 bg-[#ddbfc3]/70" />
            <Heart className="size-5 fill-[#6c0029] text-[#6c0029]" />
            <div className="h-px w-12 bg-[#ddbfc3]/70" />
            <Sparkles className="size-4" />
          </div>

          <p className="font-serif text-xl font-bold italic leading-7 text-[#6c0029] sm:text-2xl sm:leading-8">
            Hecho con todo mi amor para iluminar cada uno de tus días de diciembre 🕯️❤️
          </p>

          <p className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#456553]">
            Adviento de amor & ilusión · Colección íntima de recuerdos
          </p>

          <p className="text-[13px] font-medium text-[#897174]">
            Guarda cada cupón y cada carta en tu corazón · Nuestro viaje de 31 días juntos
          </p>
        </div>
      </footer>

      {/* Modals */}
      <CouponModal
        day={selectedOpenDay}
        progress={
          selectedOpenDay
            ? progressMap.get(selectedOpenDay.day) ?? null
            : null
        }
        isPreview={isPreview}
        isRedeeming={isPending}
        onClose={() => setSelectedOpenDay(null)}
        onRedeem={handleRedeem}
      />

      <LockedDayModal
        day={selectedLockedDay}
        onClose={() => setSelectedLockedDay(null)}
      />
    </div>
  );
}
