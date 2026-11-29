import {
  Home,
  BookOpen,
  Mic,
  CheckCircle2,
  Languages,
  ChevronDown,
  Wifi,
  WifiOff,
} from 'lucide-react';
import type { Language, NavTab } from '../types/learning';
import type { MotherTongueOption } from '../data/languagesConfig';
import { UI_STRINGS, t } from '../data/uiStrings';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  language: Language;
  selectedMotherTongueCode: string;
  availableLanguages: MotherTongueOption[];
  onSelectLanguageCode: (code: string) => void;
  isOnline: boolean;
}

const NAV_ITEMS: { id: NavTab; icon: typeof Home }[] = [
  { id: 'home', icon: Home },
  { id: 'learn', icon: BookOpen },
  { id: 'ask', icon: Mic },
  { id: 'quiz', icon: CheckCircle2 },
];

export function Navbar({
  activeTab,
  onSelectTab,
  language,
  selectedMotherTongueCode,
  availableLanguages,
  onSelectLanguageCode,
  isOnline,
}: NavbarProps) {
  return (
    <>
      {/* Top Bar: 3-Zone Desktop Contract + Compact Mobile Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-12 md:h-16 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark + Clear ONLINE / OFFLINE Indicator */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              className="font-display text-base sm:text-lg md:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-teal-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              {UI_STRINGS.brandName}
            </button>

            <span
              role="status"
              aria-live="polite"
              title={
                isOnline
                  ? 'Connected to internet (Online AI active)'
                  : 'Offline Mode (Using saved lessons, quizzes & offline library)'
              }
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] sm:text-xs font-bold tracking-wide whitespace-nowrap shrink-0 ${
                isOnline
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-amber-50 border-amber-300 text-amber-900'
              }`}
            >
              {isOnline ? (
                <Wifi className="w-3 h-3 shrink-0" aria-hidden="true" />
              ) : (
                <WifiOff className="w-3 h-3 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isOnline
                  ? language === 'kn'
                    ? 'ಆನ್‌ಲೈನ್'
                    : 'ONLINE'
                  : language === 'kn'
                    ? 'ಆಫ್‌ಲೈನ್'
                    : 'OFFLINE'}
              </span>
            </span>
          </div>

          {/* Zone 2: 4 Clean Single-Line Nav Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${
                    isActive
                      ? 'border-teal-700 text-teal-800'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {t(UI_STRINGS.nav[item.id], language)}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Selector + Optional Compact PWA Install Button */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:inline-flex">
              <PWAInstallButton language={language} compact />
            </div>
            <div className="relative flex items-center shrink-0">
              <Languages
                className="w-4 h-4 text-white absolute left-2.5 sm:left-3 pointer-events-none"
                aria-hidden="true"
              />
              <select
                aria-label="Select learning language"
                value={selectedMotherTongueCode}
                onChange={(e) => onSelectLanguageCode(e.target.value)}
                className="appearance-none min-h-[38px] md:min-h-[44px] pl-8 sm:pl-9 pr-7 sm:pr-8 py-1.5 rounded-xl bg-teal-700 text-white text-xs sm:text-sm font-semibold hover:bg-teal-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 max-w-[136px] sm:max-w-[205px] truncate"
              >
                {availableLanguages.map((opt) => (
                  <option
                    key={opt.code}
                    value={opt.code}
                    className="bg-white text-slate-900"
                  >
                    {opt.nativeLabel}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-white/90 absolute right-2 sm:right-2.5 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Thumb-Zone Navigation */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-4 h-14 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-teal-700 ${
                  isActive
                    ? 'text-teal-800 font-semibold'
                    : 'text-slate-500 hover:text-slate-900 font-medium'
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`}
                  aria-hidden="true"
                />
                <span className="text-[11px] leading-tight mt-0.5 whitespace-nowrap">
                  {t(UI_STRINGS.nav[item.id], language)}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
