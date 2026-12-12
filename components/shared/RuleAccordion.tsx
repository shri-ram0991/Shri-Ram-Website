'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ashramRuleParts } from '@/data/rules';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { cn } from '@/lib/utils';

export function RuleAccordion() {
  const { isHindi } = useLanguage();
  const [activePartId, setActivePartId] = useState<string>('all');
  const [openRules, setOpenRules] = useState<number[]>([1, 3, 7, 11]);

  const toggleRule = (ruleNumber: number) => {
    setOpenRules((prev) =>
      prev.includes(ruleNumber)
        ? prev.filter((n) => n !== ruleNumber)
        : [...prev, ruleNumber]
    );
  };

  const expandAll = () => {
    setOpenRules(
      ashramRuleParts.flatMap((part) => part.rules.map((r) => r.number))
    );
  };

  const collapseAll = () => {
    setOpenRules([]);
  };

  const visibleParts =
    activePartId === 'all'
      ? ashramRuleParts
      : ashramRuleParts.filter((part) => part.id === activePartId);

  return (
    <div className="space-y-8">
      {/* Filter Controls & Expand/Collapse Bar */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label={isHindi ? 'नियम भाग चुनें' : 'Select Rulebook Part'}
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#B77A20]/25 bg-[#F1E8D7]/80 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activePartId === 'all'}
            onClick={() => setActivePartId('all')}
            className={cn(
              'rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors',
              activePartId === 'all'
                ? 'bg-[#3E2B1D] text-[#F9F4E8]'
                : 'text-[#613D20] hover:text-[#3E2B1D]'
            )}
          >
            {isHindi ? 'सभी 14 नियम' : 'All 14 Rules'}
          </button>
          {ashramRuleParts.map((part) => (
            <button
              key={part.id}
              type="button"
              role="tab"
              aria-selected={activePartId === part.id}
              onClick={() => setActivePartId(part.id)}
              className={cn(
                'rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors',
                activePartId === part.id
                  ? 'bg-[#3E2B1D] text-[#F9F4E8]'
                  : 'text-[#613D20] hover:text-[#3E2B1D]'
              )}
            >
              {isHindi ? part.rangeLabelHi : part.rangeLabelEn}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <button
            type="button"
            onClick={expandAll}
            className="text-[#B77A20] underline-offset-4 hover:underline"
          >
            {isHindi ? 'सभी खोलें' : 'Expand All'}
          </button>
          <span aria-hidden="true" className="text-[#B77A20]/40">
            ·
          </span>
          <button
            type="button"
            onClick={collapseAll}
            className="text-[#613D20] underline-offset-4 hover:underline"
          >
            {isHindi ? 'सभी बंद करें' : 'Collapse All'}
          </button>
        </div>
      </div>

      {/* Three Organized Parts */}
      <div className="space-y-10">
        {visibleParts.map((part) => (
          <div key={part.id} className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#B77A20]/25 pb-3">
              <h3 className="text-lg font-bold text-[#3E2B1D] sm:text-xl">
                {isHindi ? part.partLabelHi : part.partLabelEn}
              </h3>
              <span className="text-xs font-semibold text-[#B77A20]">
                {isHindi ? part.rangeLabelHi : part.rangeLabelEn}
              </span>
            </div>

            <div className="space-y-3">
              {part.rules.map((rule) => {
                const isOpen = openRules.includes(rule.number);
                const panelId = `rule-panel-${rule.number}`;
                const triggerId = `rule-trigger-${rule.number}`;

                return (
                  <div
                    key={rule.number}
                    className="overflow-hidden rounded-xl border border-[#B77A20]/20 bg-white transition-colors hover:border-[#B77A20]/45"
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleRule(rule.number)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="flex items-center gap-3.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1E8D7] text-xs font-bold text-[#B77A20] tabular-nums">
                          {rule.number}
                        </span>
                        <span className="text-base font-bold text-[#3E2B1D]">
                          {isHindi
                            ? `${rule.number}. ${rule.titleHi}`
                            : `${rule.number}. ${rule.titleEn}`}
                        </span>
                      </span>
                      <ChevronDown
                        className={cn(
                          'h-5 w-5 shrink-0 text-[#B77A20] transition-transform duration-200',
                          isOpen && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="border-t border-[#B77A20]/15 bg-[#F9F4E8]/55 px-5 py-5"
                      >
                        <p className="text-sm font-medium leading-relaxed text-[#3E2B1D] sm:text-base">
                          {isHindi ? rule.summaryHi : rule.summaryEn}
                        </p>
                        <ul className="mt-4 space-y-2 border-t border-[#B77A20]/15 pt-4">
                          {(isHindi ? rule.pointsHi : rule.pointsEn).map(
                            (point, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#613D20]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B77A20]"
                                />
                                <span>{point}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
