import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Globe,
  Video,
  X,
} from 'lucide-react';
import { SERVICES } from '../data/studioData';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialContext?: string;
}

interface MonthSpec {
  label: string;
  year: number;
  monthIndex: number; // 0-indexed
  daysInMonth: number;
  startWeekday: number; // 0=Sun..6=Sat
  availableDays: number[];
  nextMonthPrefix?: string;
}

const MONTHS: MonthSpec[] = [
  {
    label: 'November',
    year: 2026,
    monthIndex: 10,
    daysInMonth: 30,
    startWeekday: 0, // Nov 1 2026 is Sunday
    availableDays: [26, 27, 28, 30],
    nextMonthPrefix: 'DEC',
  },
  {
    label: 'December',
    year: 2026,
    monthIndex: 11,
    daysInMonth: 31,
    startWeekday: 2, // Dec 1 2026 is Tuesday
    availableDays: [1, 2, 4, 5, 8, 9, 11, 14, 16, 18, 21, 22, 28, 29],
    nextMonthPrefix: 'JAN',
  },
  {
    label: 'January',
    year: 2027,
    monthIndex: 0,
    daysInMonth: 31,
    startWeekday: 5, // Jan 1 2027 is Friday
    availableDays: [4, 5, 7, 8, 11, 12, 14, 15, 18, 19, 21, 22, 25, 26],
  },
];

const TIME_SLOTS = ['11:00 AM', '12:30 PM', '3:00 PM', '5:30 PM', '7:00 PM'];
const TIMEZONES = [
  'Asia/Kolkata',
  'Asia/Dubai',
  'Europe/London',
  'America/New_York',
  'America/Los_Angeles',
];

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  isOpen,
  onClose,
  initialContext,
}) => {
  const [tab, setTab] = useState<'schedule' | 'message'>('schedule');
  const [monthIdx, setMonthIdx] = useState(0);
  const [selectedDay, setSelectedDay] = useState<number>(26);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [timezone, setTimezone] = useState('Asia/Kolkata');
  const [step, setStep] = useState<'calendar' | 'details' | 'confirmed'>('calendar');

  // Booking form fields
  const [coupleNames, setCoupleNames] = useState('');
  const [email, setEmail] = useState('');
  const [weddingCity, setWeddingCity] = useState('');
  const [notes, setNotes] = useState('');

  // Direct message fields
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [msgSent, setMsgSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (initialContext) {
      setNotes(`Interested in: ${initialContext}`);
    }
  }, [initialContext]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const currentMonth = MONTHS[monthIdx];

  // Build calendar cells matching screenshot 3 (showing Nov 8..30 + DEC 1..12 style clean weeks)
  const buildCalendarCells = () => {
    const cells: {
      key: string;
      day: number;
      isCurrentMonth: boolean;
      isAvailable: boolean;
      badge?: string;
    }[] = [];

    if (monthIdx === 0) {
      // Match screenshot 3 exact November 2026 look (starts at week of Nov 8 through Dec 12)
      for (let d = 8; d <= 30; d++) {
        cells.push({
          key: `curr-${d}`,
          day: d,
          isCurrentMonth: true,
          isAvailable: currentMonth.availableDays.includes(d),
        });
      }
      for (let d = 1; d <= 12; d++) {
        cells.push({
          key: `next-${d}`,
          day: d,
          isCurrentMonth: false,
          isAvailable: d === 1 || d === 2,
          badge: d === 1 ? 'DEC' : undefined,
        });
      }
      return cells;
    }

    for (let i = 0; i < currentMonth.startWeekday; i++) {
      cells.push({
        key: `pad-${i}`,
        day: 0,
        isCurrentMonth: false,
        isAvailable: false,
      });
    }
    for (let d = 1; d <= currentMonth.daysInMonth; d++) {
      cells.push({
        key: `curr-${d}`,
        day: d,
        isCurrentMonth: true,
        isAvailable: currentMonth.availableDays.includes(d),
      });
    }
    return cells;
  };

  const cells = buildCalendarCells();

  const handleSelectCell = (cell: (typeof cells)[number]) => {
    if (!cell.isAvailable || cell.day === 0) return;
    if (!cell.isCurrentMonth && monthIdx === 0) {
      setMonthIdx(1);
      setSelectedDay(cell.day);
      setSelectedTime(null);
      return;
    }
    setSelectedDay(cell.day);
    setSelectedTime(null);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirmed');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setMsgSent(true);
  };

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const copyStudioEmail = () => {
    navigator.clipboard?.writeText('hello@therockford.studio').catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const resetDrawerFlow = () => {
    setStep('calendar');
    setSelectedTime(null);
    setMsgSent(false);
  };

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[200] ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* Dimmed Backdrop (exact baseline.agency rgba(0,0,0,0.3)) */}
      <div
        onClick={onClose}
        className="booking-drawer-backdrop fixed inset-0 bg-black/35 backdrop-blur-[2px]"
        style={{ opacity: isOpen ? 1 : 0 }}
      />

      {/* Slide-in Right Panel (exact width: min(520px, 100vw), cubic-bezier(0.77, 0, 0.175, 1)) */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Book a call or contact The Rockford"
        className="surface-light booking-drawer-panel fixed top-0 right-0 z-[201] h-[100dvh] w-[min(520px,100vw)] bg-white text-[#101010] shadow-2xl flex flex-col"
        style={{
          transform: isOpen ? 'translateX(0%)' : 'translateX(100%)',
        }}
      >
        {/* Drawer Header matching screenshot 3 */}
        <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-black/10 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <h2 className="text-[14px] sm:text-[15px] font-semibold tracking-[-0.02em] text-[#101010] whitespace-nowrap">
              Book a call
            </h2>
            <div className="inline-flex items-center rounded-md bg-[#f3f3f3] p-0.5 text-[11.5px] sm:text-[12px] font-medium">
              <button
                type="button"
                onClick={() => {
                  setTab('schedule');
                  resetDrawerFlow();
                }}
                data-cursor-grow="true"
                className={`px-2 sm:px-2.5 py-1 rounded-[5px] transition-colors ${
                  tab === 'schedule'
                    ? 'bg-white text-[#101010] shadow-xs'
                    : 'text-black/50 hover:text-[#101010]'
                }`}
              >
                Schedule
              </button>
              <button
                type="button"
                onClick={() => setTab('message')}
                data-cursor-grow="true"
                className={`px-2 sm:px-2.5 py-1 rounded-[5px] transition-colors ${
                  tab === 'message'
                    ? 'bg-white text-[#101010] shadow-xs'
                    : 'text-black/50 hover:text-[#101010]'
                }`}
              >
                Message
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            data-cursor-grow="true"
            className="w-8 h-8 shrink-0 rounded-full border border-black/15 flex items-center justify-center text-black/75 hover:bg-black/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Drawer Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-6">
          {tab === 'schedule' ? (
            <>
              {/* Host Profile Header (exact Cal.com layout from screenshot 3) */}
              <div className="pb-5 border-b border-black/8">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <img
                    src="/images/sid-malik.jpg"
                    alt="Sid Malik"
                    className="w-7 h-7 rounded-full object-cover border border-black/10"
                  />
                  <span className="text-[13px] font-medium text-black/60">
                    Sid Malik
                  </span>
                </div>

                <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#101010]">
                  30 Min Consultation
                </h3>

                <p className="mt-1.5 text-[13.5px] leading-[1.5] text-black/55">
                  Looking forward to hearing about your wedding dates, venues, and vision. Pick a time below so we can make the most of our call together.
                </p>

                {/* Metadata Stack matching screenshot 3 */}
                <div className="mt-4 flex flex-col gap-2 text-[13px] text-black/65">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-black/45" />
                    <span>30m</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Video className="w-4 h-4 text-emerald-600" />
                    <span>Google Meet</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-black/45" />
                    <select
                      aria-label="Select timezone"
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="bg-transparent font-medium text-black/75 focus:outline-none pr-1"
                    >
                      {TIMEZONES.map((tz) => (
                        <option key={tz} value={tz}>
                          {tz}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Calendar / Time / Details Flow */}
              {step === 'calendar' && (
                <div className="pt-5">
                  {/* Month Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-[15px] tracking-[-0.02em]">
                      <span className="font-semibold text-[#101010]">
                        {currentMonth.label}
                      </span>{' '}
                      <span className="text-black/45">{currentMonth.year}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={monthIdx === 0}
                        onClick={() => {
                          setMonthIdx((m) => Math.max(0, m - 1));
                          setSelectedTime(null);
                        }}
                        aria-label="Previous month"
                        data-cursor-grow="true"
                        className="w-7 h-7 rounded-md flex items-center justify-center text-black/60 hover:bg-black/5 disabled:opacity-25"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={monthIdx === MONTHS.length - 1}
                        onClick={() => {
                          setMonthIdx((m) => Math.min(MONTHS.length - 1, m + 1));
                          setSelectedDay(MONTHS[Math.min(MONTHS.length - 1, monthIdx + 1)].availableDays[0]);
                          setSelectedTime(null);
                        }}
                        aria-label="Next month"
                        data-cursor-grow="true"
                        className="w-7 h-7 rounded-md flex items-center justify-center text-black/60 hover:bg-black/5 disabled:opacity-25"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Weekday Labels */}
                  <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-medium tracking-[0.06em] text-black/45 mb-2">
                    {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
                      <div key={day} className="py-1">
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Calendar Grid matching screenshot 3 soft gray tiles + black active tile */}
                  <div className="grid grid-cols-7 gap-1.5">
                    {cells.map((cell) => {
                      if (cell.day === 0) {
                        return <div key={cell.key} className="aspect-square" />;
                      }
                      const isSelected =
                        cell.isCurrentMonth && cell.day === selectedDay;
                      return (
                        <button
                          key={cell.key}
                          type="button"
                          disabled={!cell.isAvailable}
                          onClick={() => handleSelectCell(cell)}
                          data-cursor-grow={cell.isAvailable ? 'true' : undefined}
                          className={`relative aspect-square rounded-[7px] flex flex-col items-center justify-center text-[13px] font-medium transition-all ${
                            isSelected
                              ? 'bg-[#111111] text-white'
                              : cell.isAvailable
                                ? 'bg-[#ededed] text-[#111111] hover:bg-[#dedede]'
                                : 'bg-transparent text-black/30 cursor-default'
                          }`}
                        >
                          {cell.badge && (
                            <span className="absolute top-1 left-1.5 text-[8px] font-semibold tracking-[0.04em] text-black/50">
                              {cell.badge}
                            </span>
                          )}
                          <span>{cell.day}</span>
                          {isSelected && (
                            <span className="w-1 h-1 rounded-full bg-white mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Time Slots for Selected Date */}
                  <div className="mt-6 pt-5 border-t border-black/10">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[13px] font-semibold tracking-[-0.02em] text-[#101010]">
                        {currentMonth.label} {selectedDay}, {currentMonth.year}
                      </span>
                      <span className="text-[12px] text-black/45">
                        Select a time
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            data-cursor-grow="true"
                            className={`py-2.5 px-3 rounded-[6px] border text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                              active
                                ? 'bg-[#101010] border-[#101010] text-white'
                                : 'border-black/15 text-[#101010] hover:border-black'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>

                    {selectedTime && (
                      <button
                        type="button"
                        onClick={() => setStep('details')}
                        data-cursor-grow="true"
                        className="mt-4 w-full py-3 bg-[#101010] text-white text-[14px] font-medium tracking-[-0.02em] hover:bg-black/85 transition-colors"
                      >
                        Continue — {currentMonth.label} {selectedDay} at {selectedTime}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {step === 'details' && (
                <form onSubmit={handleConfirmBooking} className="pt-5 space-y-4">
                  <div className="flex items-center justify-between bg-[#f6f6f6] px-3.5 py-2.5 text-[13px]">
                    <span className="font-medium text-[#101010]">
                      {currentMonth.label} {selectedDay}, {currentMonth.year} · {selectedTime}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep('calendar')}
                      className="text-black/50 underline hover:text-black text-[12px]"
                    >
                      Change
                    </button>
                  </div>

                  <div>
                    <label className="block text-[12px] font-medium text-black/65 mb-1.5">
                      Couple&rsquo;s names *
                    </label>
                    <input
                      type="text"
                      required
                      value={coupleNames}
                      onChange={(e) => setCoupleNames(e.target.value)}
                      placeholder="e.g. Ananya & Rohan"
                      className="w-full px-3.5 py-2.5 border border-black/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-medium text-black/65 mb-1.5">
                      Email address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 border border-black/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-medium text-black/65 mb-1.5">
                      Wedding month &amp; city
                    </label>
                    <input
                      type="text"
                      value={weddingCity}
                      onChange={(e) => setWeddingCity(e.target.value)}
                      placeholder="e.g. February 2027 · Udaipur"
                      className="w-full px-3.5 py-2.5 border border-black/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-medium text-black/65 mb-1.5">
                      Anything we should know?
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Events you're planning, number of performances, or songs you love..."
                      className="w-full px-3.5 py-2.5 border border-black/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-black resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    data-cursor-grow="true"
                    className="w-full py-3 bg-[#101010] text-white text-[14px] font-medium tracking-[-0.02em] hover:bg-black/85 transition-colors"
                  >
                    Confirm 30 Min Consultation
                  </button>
                </form>
              )}

              {step === 'confirmed' && (
                <div className="pt-8 text-center">
                  <div className="w-11 h-11 rounded-full bg-[#101010] text-white flex items-center justify-center mx-auto mb-4">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="text-[20px] font-semibold tracking-[-0.03em] text-[#101010]">
                    You&rsquo;re booked with Sid Malik
                  </h4>
                  <p className="mt-2 text-[14px] text-black/60 leading-[1.5] max-w-[340px] mx-auto">
                    A Google Meet invitation for{' '}
                    <strong className="text-[#101010]">
                      {currentMonth.label} {selectedDay}, {currentMonth.year} at {selectedTime}
                    </strong>{' '}
                    ({timezone}) has been prepared for{' '}
                    <strong className="text-[#101010]">{email || 'your inbox'}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      resetDrawerFlow();
                      onClose();
                    }}
                    data-cursor-grow="true"
                    className="mt-6 px-5 py-2.5 border border-black/20 text-[13px] font-medium hover:border-black transition-colors"
                  >
                    Return to studio
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Direct Contact Message Tab */
            <div>
              {msgSent ? (
                <div className="py-12 text-center">
                  <div className="w-11 h-11 rounded-full bg-[#101010] text-white flex items-center justify-center mx-auto mb-4">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="text-[20px] font-semibold tracking-[-0.03em]">
                    Enquiry received
                  </h4>
                  <p className="mt-2 text-[14px] text-black/55 max-w-[340px] mx-auto leading-[1.5]">
                    Sid and The Rockford team will reply within 24 hours with availability and next steps.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMsgSent(false);
                      onClose();
                    }}
                    className="mt-6 px-5 py-2.5 border border-black/20 text-[13px] font-medium hover:border-black"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-4">
                  <div>
                    <h3 className="text-[20px] font-semibold tracking-[-0.03em]">
                      Tell us about your celebration
                    </h3>
                    <p className="mt-1 text-[13.5px] text-black/55">
                      Prefer email? Send us a brief and we&rsquo;ll respond within a day.
                    </p>
                  </div>

                  <div>
                    <label className="block text-[12px] font-medium text-black/65 mb-1.5">
                      Your names *
                    </label>
                    <input
                      type="text"
                      required
                      value={coupleNames}
                      onChange={(e) => setCoupleNames(e.target.value)}
                      placeholder="e.g. Meera & Kabir"
                      className="w-full px-3.5 py-2.5 border border-black/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-black"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[12px] font-medium text-black/65 mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 border border-black/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-black/65 mb-1.5">
                        Date &amp; location
                      </label>
                      <input
                        type="text"
                        value={weddingCity}
                        onChange={(e) => setWeddingCity(e.target.value)}
                        placeholder="Dec 2026 · Jaipur"
                        className="w-full px-3.5 py-2.5 border border-black/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-[12px] font-medium text-black/65 mb-2">
                      Services interested in
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.map((svc) => {
                        const active = selectedServices.includes(svc.title);
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => toggleService(svc.title)}
                            className={`rounded-[6px] border px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                              active
                                ? 'bg-[#101010] border-[#101010] text-white'
                                : 'border-[#d2d2d2] text-black/70 hover:border-black'
                            }`}
                          >
                            {svc.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-medium text-black/65 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your events, music vibe, or how many family performances you're planning..."
                      className="w-full px-3.5 py-2.5 border border-black/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-black resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    data-cursor-grow="true"
                    className="w-full py-3 bg-[#101010] text-white text-[14px] font-medium tracking-[-0.02em] hover:bg-black/85 transition-colors"
                  >
                    Send enquiry
                  </button>

                  <div className="pt-3 border-t border-black/10 flex items-center justify-between text-[12.5px] text-black/50">
                    <span>hello@therockford.studio</span>
                    <button
                      type="button"
                      onClick={copyStudioEmail}
                      className="inline-flex items-center gap-1.5 text-[#101010] font-medium hover:opacity-60"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedEmail ? 'Copied' : 'Copy email'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
