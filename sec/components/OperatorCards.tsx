import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarDays, CheckCircle2, Signal, X } from 'lucide-react';
import {
  Language,
  OPERATORS,
  OperatorId,
  OperatorInfo,
  SITE_COPY,
} from '../data/portalData';
import { OperatorLogo } from './BrandEmblems';

interface OperatorCardsProps {
  lang: Language;
  selectedOperator: OperatorId;
  onSelectForCheck: (opId: OperatorId) => void;
  externalModalOperator?: OperatorId | null;
  onClearExternalModal?: () => void;
}

export const OperatorCards: React.FC<OperatorCardsProps> = ({
  lang,
  selectedOperator,
  onSelectForCheck,
  externalModalOperator,
  onClearExternalModal,
}) => {
  const copy = SITE_COPY[lang];
  const [activeModalOp, setActiveModalOp] = useState<OperatorId | null>(null);

  const modalOpId = externalModalOperator ?? activeModalOp;
  const modalOperator: OperatorInfo | undefined = OPERATORS.find(
    (op) => op.id === modalOpId
  );

  const closeModal = () => {
    setActiveModalOp(null);
    if (onClearExternalModal) onClearExternalModal();
  };

  return (
    <section
      id="operators"
      className="relative max-w-[1160px] mx-auto px-3 sm:px-6 pt-3.5 sm:pt-5 pb-2 sm:pb-3"
    >
      <p className="sm:hidden text-[15px] font-bold text-[#102E24] dark:text-[#ECF5F1] mb-2.5 px-0.5">
        {lang === 'bn' ? 'অপারেটর নির্বাচন করুন:' : 'Select your operator:'}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
        {OPERATORS.map((op, index) => {
          const isSelected = selectedOperator === op.id;
          const isLastOdd = index === OPERATORS.length - 1;
          return (
            <motion.article
              key={op.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.36,
                delay: 0.05 + index * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => {
                if (window.innerWidth < 640) {
                  onSelectForCheck(op.id);
                }
              }}
              className={`portal-card portal-card-hover rounded-xl p-2.5 sm:p-4 flex flex-row sm:flex-col items-center gap-2.5 sm:gap-0 relative overflow-hidden cursor-pointer sm:cursor-default ${
                isLastOdd
                  ? 'col-span-2 sm:col-span-1 justify-center text-center sm:text-center'
                  : 'text-left sm:text-center'
              } ${
                isSelected
                  ? 'ring-2 ring-[#006A4E]/45 dark:ring-[#34D399]/50 border-[#006A4E]/45 dark:border-[#34D399]/50'
                  : ''
              }`}
            >
              {/* Clean white logo plate so official brand logos always have crisp contrast in BOTH Light & Dark mode */}
              <div
                className={`rounded-lg bg-white flex items-center justify-center shrink-0 border border-slate-100/80 sm:border-0 dark:shadow-sm sm:w-full sm:h-14 sm:px-3 sm:mb-2.5 ${
                  op.id === 'teletalk'
                    ? 'w-20 h-11 px-1.5 py-1'
                    : op.id === 'banglalink'
                    ? 'w-14 h-11 px-1.5 py-1'
                    : 'w-11 h-11 p-1.5'
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.07 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="flex items-center justify-center w-full h-full"
                >
                  <OperatorLogo
                    operator={op.id}
                    className={
                      op.id === 'banglalink'
                        ? 'h-5 sm:h-9 w-auto max-w-full sm:max-w-[152px] object-contain'
                        : op.id === 'teletalk'
                        ? 'h-9 sm:h-[46px] w-auto max-w-full sm:max-w-[138px] object-contain'
                        : 'h-8 sm:h-[50px] w-auto max-w-full sm:max-w-[116px] object-contain'
                    }
                  />
                </motion.div>
              </div>

              <div
                className={`min-w-0 sm:w-full flex flex-col sm:items-center ${
                  isLastOdd ? 'flex-none items-center sm:flex-1' : 'flex-1'
                }`}
              >
                <h2 className="text-[14px] sm:text-[17px] font-bold text-[#102E24] dark:text-[#ECF5F1] tracking-tight leading-snug truncate w-full">
                  {lang === 'bn' ? op.nameBn.split(' ')[0] : op.nameEn.split(' ')[0]}
                  <span className="hidden sm:inline">
                    {lang === 'bn'
                      ? op.nameBn.includes(' ')
                        ? ` ${op.nameBn.split(' ').slice(1).join(' ')}`
                        : ''
                      : op.nameEn.includes(' ')
                      ? ` ${op.nameEn.split(' ').slice(1).join(' ')}`
                      : ''}
                  </span>
                </h2>
                <p className="hidden sm:block text-[11px] font-semibold text-slate-500 dark:text-emerald-200/70 font-sans tracking-tight">
                  {op.officialName}
                </p>
                <p className="text-[11px] sm:text-[13px] font-semibold text-[#005E45] dark:text-[#6EE7B7] sm:mt-1 sm:mb-3 truncate">
                  <span className="sm:hidden">
                    {lang === 'bn' ? '৫০ GB ফ্রি' : '50 GB Free'}
                  </span>
                  <span className="hidden sm:inline">
                    {lang === 'bn' ? op.offerBn : op.offerEn}
                  </span>
                </p>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveModalOp(op.id);
                  }}
                  className="hidden sm:inline-flex w-full py-2 px-3 rounded-md bg-gradient-to-r from-[#005D44] to-[#007354] hover:from-[#004A36] hover:to-[#006147] dark:from-[#0E7256] dark:to-[#138867] dark:hover:from-[#128967] dark:hover:to-[#189E78] text-white text-xs sm:text-[13px] font-semibold items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                >
                  <span>{copy.learnMore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Operator Details Modal */}
      <AnimatePresence>
        {modalOperator && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-[#04140F]/65 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-[#0F221C] rounded-2xl shadow-2xl border border-emerald-900/15 dark:border-emerald-400/20 overflow-hidden"
            >
              <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100 dark:border-emerald-900/40 bg-[#F4F9F6] dark:bg-[#132C24]">
                <div className="flex items-center gap-3.5">
                  <div className="px-3 py-2 rounded-xl bg-white shadow-sm flex items-center justify-center border border-black/5">
                    <OperatorLogo
                      operator={modalOperator.id}
                      className="h-9 w-auto max-w-[100px] object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#102E24] dark:text-white leading-tight">
                      {lang === 'bn' ? modalOperator.nameBn : modalOperator.nameEn}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 dark:text-emerald-200/75 font-sans">
                      {modalOperator.officialName}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-slate-600 dark:text-emerald-100 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-[#122B23] dark:text-[#E8F3EE]">
                <p className="text-sm text-slate-700 dark:text-emerald-50/85 leading-relaxed">
                  {lang === 'bn' ? modalOperator.summaryBn : modalOperator.summaryEn}
                </p>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-[#F4F8F6] dark:bg-[#142D25] border border-emerald-900/10 dark:border-emerald-400/15 p-3 flex items-center gap-2.5">
                    <CalendarDays className="w-4 h-4 text-[#006A4E] dark:text-[#6EE7B7] shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-500 dark:text-emerald-200/65">
                        {lang === 'bn' ? 'মেয়াদ' : 'Validity'}
                      </p>
                      <p className="font-bold text-[#102E24] dark:text-white">
                        {lang === 'bn'
                          ? modalOperator.validityBn
                          : modalOperator.validityEn}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F4F8F6] dark:bg-[#142D25] border border-emerald-900/10 dark:border-emerald-400/15 p-3 flex items-center gap-2.5">
                    <Signal className="w-4 h-4 text-[#006A4E] dark:text-[#6EE7B7] shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-500 dark:text-emerald-200/65">
                        {lang === 'bn' ? 'নেটওয়ার্ক' : 'Network'}
                      </p>
                      <p className="font-bold text-[#102E24] dark:text-white">
                        {lang === 'bn'
                          ? modalOperator.networkBn
                          : modalOperator.networkEn}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#005A42] dark:text-[#6EE7B7] mb-2">
                    {lang === 'bn'
                      ? 'শর্তাবলী ও নিয়মাবলী:'
                      : 'Eligibility rules:'}
                  </p>
                  <ul className="space-y-1.5">
                    {(lang === 'bn'
                      ? modalOperator.rulesBn
                      : modalOperator.rulesEn
                    ).map((rule, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-slate-700 dark:text-emerald-50/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#006A4E] dark:text-[#34D399] mt-0.5 shrink-0" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#005A42] dark:text-[#6EE7B7] mb-1.5">
                    {lang === 'bn'
                      ? '৫০ GB ডেটা দিয়ে যা যা করতে পারবেন:'
                      : 'What you can do with 50 GB:'}
                  </p>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-600 dark:text-emerald-100/80">
                    {(lang === 'bn'
                      ? modalOperator.usageBn
                      : modalOperator.usageEn
                    ).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#006A4E] dark:text-[#34D399] font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 dark:text-emerald-100/80 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                  >
                    {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = modalOperator.id;
                      closeModal();
                      onSelectForCheck(targetId);
                    }}
                    className="px-5 py-2 rounded-lg bg-[#006A4E] hover:bg-[#00533D] dark:bg-[#138867] dark:hover:bg-[#189E78] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>
                      {lang === 'bn'
                        ? 'এই অপারেটরে যাচাই করুন'
                        : 'Check with this operator'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
