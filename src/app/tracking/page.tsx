'use client';

import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Navigation,
  Calendar,
  LocateFixed,
  Warehouse,
  Ship,
  PackageCheck,
  AlertCircle,
  Loader2,
  ShieldCheck,
  ThermometerSnowflake,
  ArrowRight,
} from 'lucide-react';

const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/7r5gokcih2kgx';

interface ShipmentRecord {
  tracking_code: string;
  client?: string;
  origin: string;
  destination: string;
  status: string;
  location: string;
  eta: string;
}

interface TimelineConfig {
  percent: number;
  barClass: string;
  textClass: string;
  stepIndex: number;
  normalizedLabel: string;
}

function getTimelineConfig(statusRaw: string): TimelineConfig {
  const normalized = (statusRaw || '').trim().toLowerCase();

  if (normalized === 'lliurat' || normalized.includes('lliurat')) {
    return {
      percent: 100,
      barClass: 'bg-emerald-600',
      textClass: 'text-emerald-700',
      stepIndex: 2,
      normalizedLabel: 'Lliurat',
    };
  }

  if (
    normalized === 'en trànsit' ||
    normalized === 'en transit' ||
    normalized.includes('trànsit') ||
    normalized.includes('transit')
  ) {
    return {
      percent: 50,
      barClass: 'bg-sky-600',
      textClass: 'text-sky-700',
      stepIndex: 1,
      normalizedLabel: 'En trànsit',
    };
  }

  return {
    percent: 10,
    barClass: 'bg-[#0B192C]',
    textClass: 'text-[#0B192C]',
    stepIndex: 0,
    normalizedLabel: statusRaw?.trim() || 'En magatzem',
  };
}

export default function TrackingPage() {
  const [trackingCode, setTrackingCode] = useState<string>('');
  const [shipment, setShipment] = useState<ShipmentRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchShipment = async (rawCode: string) => {
    const cleanCode = rawCode.trim();
    if (!cleanCode) {
      setError('Introdueix un codi de seguiment vàlid.');
      setShipment(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${SHEETDB_API_URL}/search?tracking_code=${encodeURIComponent(cleanCode)}`
      );

      if (!response.ok) {
        throw new Error('Error de connexió amb el registre logístic.');
      }

      const data: unknown = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        setShipment(data[0] as ShipmentRecord);
        setError(null);
      } else {
        setShipment(null);
        setError('Codi no trobat');
      }
    } catch {
      setShipment(null);
      setError('Codi no trobat');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void fetchShipment(trackingCode);
  };

  const handleQuickLookup = (code: string) => {
    setTrackingCode(code);
    void fetchShipment(code);
  };

  const timeline = shipment ? getTimelineConfig(shipment.status) : null;

  const milestones = [
    {
      label: 'En magatzem',
      percentLabel: '10%',
      detail: 'Verificació duanera i paletització',
      icon: Warehouse,
    },
    {
      label: 'En trànsit',
      percentLabel: '50%',
      detail: 'Transport internacional Reefer 15°C',
      icon: Ship,
    },
    {
      label: 'Lliurat',
      percentLabel: '100%',
      detail: 'Recepció certificada al destí final',
      icon: PackageCheck,
    },
  ];

  return (
    <section
      aria-labelledby="tracking-heading"
      className="min-h-[calc(100vh-140px)] bg-[#FAF9F6] text-[#0B192C] py-14 sm:py-20 border-b border-[#D4DCE4]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Search Console */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono tracking-[0.16em] uppercase text-[#9B1D22] font-medium">
            <span>Control Logístic Internacional</span>
            <span aria-hidden="true" className="text-[#8B9BB0]">
              /
            </span>
            <span className="text-[#4E6178]">Traçabilitat en temps real</span>
          </div>

          <div className="space-y-3">
            <h1
              id="tracking-heading"
              className="text-4xl sm:text-5xl font-serif font-semibold tracking-tight text-[#0B192C] leading-[1.08] text-balance"
            >
              Localitza el teu enviament
            </h1>
            <p className="text-base text-[#415368] leading-relaxed max-w-2xl">
              Introdueix el codi de seguiment de la teva expedició per consultar l&apos;estat duaner,
              la ubicació geogràfica actual i la data prevista de lliurament.
            </p>
          </div>

          {/* Search Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#D4DCE4] rounded-sm p-3 sm:p-4 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value)}
                  placeholder="Introdueix el codi de seguiment (ex. TRK-001)"
                  aria-label="Codi de seguiment"
                  className="w-full pl-10 pr-4 py-3 bg-[#FAF9F6] border border-[#CBD5E1] rounded-sm text-sm font-mono text-[#0B192C] placeholder:text-[#7E92AA] focus:outline-none focus:border-[#0B192C] focus:ring-1 focus:ring-[#0B192C] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-[#FAF9F6] bg-[#0B192C] hover:bg-[#9B1D22] disabled:opacity-60 rounded-sm transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#E4BE67]" />
                    <span>Cercant...</span>
                  </>
                ) : (
                  <>
                    <span>Cercar</span>
                    <ArrowRight className="w-4 h-4 text-[#E4BE67]" />
                  </>
                )}
              </button>
            </div>

            {/* Functional Quick-Test References */}
            <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4E6178]">
              <span className="font-mono uppercase tracking-wider text-[11px] text-[#64748B]">
                Referències actives:
              </span>
              {['TRK-001', 'TRK-002', 'TRK-003'].map((sampleCode) => (
                <button
                  key={sampleCode}
                  type="button"
                  onClick={() => handleQuickLookup(sampleCode)}
                  className="font-mono text-xs font-medium text-[#0B192C] hover:text-[#9B1D22] underline underline-offset-4 decoration-[#C6933A]/60 transition-colors cursor-pointer"
                >
                  {sampleCode}
                </button>
              ))}
            </div>
          </form>
        </div>

        {/* Red Error Message when not found */}
        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-300 text-red-700 rounded-sm px-5 py-4 flex items-center gap-3 animate-fade-in"
          >
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" aria-hidden="true" />
            <div className="text-sm font-medium">{error}</div>
          </div>
        )}

        {/* Shipment Results Card */}
        {shipment && timeline && (
          <article
            aria-live="polite"
            className="bg-white border border-[#D4DCE4] rounded-sm shadow-sm overflow-hidden animate-fade-in"
          >
            {/* Dark Maritime Header Strip */}
            <div className="bg-[#0B192C] text-[#FAF9F6] px-6 py-5 border-b border-[#C6933A]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono uppercase tracking-[0.16em] text-[#E4BE67]">
                  <span>Expedient de Seguiment</span>
                  {shipment.client && shipment.client.trim() !== '' && (
                    <>
                      <span aria-hidden="true" className="text-[#C6933A]/60">
                        ·
                      </span>
                      <span className="text-[#CBD5E1]">Client: {shipment.client.trim()}</span>
                    </>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl font-mono font-semibold tracking-wider text-[#FAF9F6] tabular-nums">
                  {shipment.tracking_code}
                </h2>
              </div>

              <div className="sm:text-right space-y-0.5">
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#A8B8CA]">
                  Estat de l&apos;enviament
                </div>
                <div className="text-lg font-serif font-semibold text-[#E4BE67]">
                  {shipment.status}
                </div>
              </div>
            </div>

            {/* Visual Timeline Progress Section */}
            <div className="px-6 py-7 border-b border-[#E2E8F0] bg-[#FAF9F6]/60 space-y-6">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#4E6178] block">
                    Progrés de la ruta
                  </span>
                  <span className={`text-base font-semibold ${timeline.textClass}`}>
                    {timeline.normalizedLabel}
                  </span>
                </div>
                <span
                  className={`text-2xl font-mono font-semibold tabular-nums ${timeline.textClass}`}
                >
                  {timeline.percent}%
                </span>
              </div>

              {/* Progress Track */}
              <div
                role="progressbar"
                aria-valuenow={timeline.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Estat de l'enviament: ${timeline.normalizedLabel} (${timeline.percent}%)`}
                className="w-full h-3 bg-[#E2E8F0] rounded-sm overflow-hidden"
              >
                <div
                  className={`h-full transition-all duration-700 ease-out rounded-sm ${timeline.barClass}`}
                  style={{ width: `${timeline.percent}%` }}
                />
              </div>

              {/* 3-Step Visual Timeline Milestones */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-1">
                {milestones.map((step, idx) => {
                  const Icon = step.icon;
                  const isCompleted = timeline.stepIndex >= idx;
                  const isDeliveredComplete = timeline.percent === 100;

                  return (
                    <div
                      key={step.label}
                      className={`flex items-start gap-3 ${
                        isCompleted ? 'opacity-100' : 'opacity-45'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-sm flex items-center justify-center shrink-0 border ${
                          isDeliveredComplete
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                            : isCompleted
                              ? 'bg-[#0B192C] border-[#0B192C] text-[#E4BE67]'
                              : 'bg-[#F1F3F5] border-[#CBD5E1] text-[#64748B]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] tabular-nums">
                          <span>{step.percentLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-sans font-semibold text-sm ${
                              isDeliveredComplete
                                ? 'text-emerald-800'
                                : isCompleted
                                  ? 'text-[#0B192C]'
                                  : 'text-[#64748B]'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                        <p className="text-xs text-[#4E6178] mt-0.5 leading-snug">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4 Key Shipment Data Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#4E6178]">
                  <MapPin className="w-3.5 h-3.5 text-[#9B1D22]" aria-hidden="true" />
                  <span>Origen</span>
                </div>
                <div className="text-lg font-serif font-semibold text-[#0B192C]">
                  {shipment.origin || '—'}
                </div>
              </div>

              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#4E6178]">
                  <Navigation className="w-3.5 h-3.5 text-[#9B1D22]" aria-hidden="true" />
                  <span>Destí</span>
                </div>
                <div className="text-lg font-serif font-semibold text-[#0B192C]">
                  {shipment.destination || '—'}
                </div>
              </div>

              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#4E6178]">
                  <LocateFixed className="w-3.5 h-3.5 text-[#0B192C]" aria-hidden="true" />
                  <span>Ubicació actual</span>
                </div>
                <div className="text-lg font-serif font-semibold text-[#0B192C]">
                  {shipment.location || '—'}
                </div>
              </div>

              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#4E6178]">
                  <Calendar className="w-3.5 h-3.5 text-[#0B192C]" aria-hidden="true" />
                  <span>Data prevista (ETA)</span>
                </div>
                <div className="text-lg font-mono font-semibold text-[#0B192C] tabular-nums">
                  {shipment.eta || '—'}
                </div>
              </div>
            </div>

            {/* Technical Custody Footer */}
            <div className="px-6 py-3.5 bg-[#F1F3F5] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#415368]">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#9B1D22] shrink-0" aria-hidden="true" />
                <span>Documentació duanera EMCS / DUA verificada</span>
              </span>
              <span className="flex items-center gap-2 font-mono tabular-nums text-[11px]">
                <ThermometerSnowflake className="w-3.5 h-3.5 text-[#0B192C] shrink-0" aria-hidden="true" />
                <span>Reefer 14°C–16°C · EN 12830</span>
              </span>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
