'use client';

import React, { useState, useMemo, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  Plus,
  User,
  Briefcase,
  ArrowRight,
} from 'lucide-react';
import { formatDate } from '@/lib/utils/dateFormat';

export interface CalendarTask {
  id: string;
  title: string;
  description?: string;
  status: string;
  priority: string;
  start_date: string | null;
  due_date: string | null;
  department_name?: string;
  project_name?: string | null;
  assignee_name?: string;
  assignee_avatar?: string | null;
}

interface TaskCalendarViewProps {
  tasks: CalendarTask[];
  onTaskClick?: (task: CalendarTask) => void;
  onCreateTask?: (dateStr: string) => void;
  canCreateTask?: boolean;
}

const DAYS_OF_WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// Helper to determine clean badge code (like CRE-18, MKT-24, ENG-39 in the design)
function getTaskTag(task: CalendarTask): string {
  const dept = task.department_name?.trim().toUpperCase();
  let prefix = 'TSK';
  if (dept) {
    if (dept.includes('CREAT') || dept.includes('DESIGN') || dept.includes('ART')) prefix = 'CRE';
    else if (dept.includes('MARKET') || dept.includes('GROWTH') || dept.includes('SALES')) prefix = 'MKT';
    else if (dept.includes('ENG') || dept.includes('TECH') || dept.includes('DEV')) prefix = 'ENG';
    else if (dept.includes('EMAIL') || dept.includes('OPER')) prefix = 'EML';
    else prefix = dept.slice(0, 3);
  } else if (task.project_name) {
    prefix = task.project_name.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'PRJ';
  }
  // Generate short numeric suffix from id
  const num = Math.abs(
    task.id.split('').reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) % 100, 7)
  );
  return `${prefix}-${num || '01'}`;
}

// Generate color styling matching the uploaded design
function getTaskColorStyle(task: CalendarTask): {
  container: string;
  tag: string;
  dot: string;
} {
  const dept = (task.department_name || '').toLowerCase();
  const priority = (task.priority || '').toLowerCase();
  const status = (task.status || '').toLowerCase();

  if (status === 'approved') {
    return {
      container:
        'bg-emerald-50 text-emerald-900 border-emerald-200 hover:border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-800/60 dark:hover:border-emerald-700 shadow-xs',
      tag: 'bg-emerald-200/80 text-emerald-900 dark:bg-emerald-800/80 dark:text-emerald-100',
      dot: 'bg-emerald-500',
    };
  }

  if (priority === 'urgent') {
    return {
      container:
        'bg-rose-50 text-rose-900 border-rose-200 hover:border-rose-300 dark:bg-rose-950/40 dark:text-rose-200 dark:border-rose-800/60 dark:hover:border-rose-700 shadow-xs',
      tag: 'bg-rose-200/80 text-rose-900 dark:bg-rose-800/80 dark:text-rose-100',
      dot: 'bg-rose-500',
    };
  }

  if (dept.includes('creat') || dept.includes('design')) {
    return {
      container:
        'bg-purple-50 text-purple-900 border-purple-200 hover:border-purple-300 dark:bg-purple-950/40 dark:text-purple-200 dark:border-purple-800/60 dark:hover:border-purple-700 shadow-xs',
      tag: 'bg-purple-200/80 text-purple-900 dark:bg-purple-800/80 dark:text-purple-100',
      dot: 'bg-purple-500',
    };
  }

  if (dept.includes('market') || dept.includes('growth')) {
    return {
      container:
        'bg-sky-50 text-sky-900 border-sky-200 hover:border-sky-300 dark:bg-sky-950/40 dark:text-sky-200 dark:border-sky-800/60 dark:hover:border-sky-700 shadow-xs',
      tag: 'bg-sky-200/80 text-sky-900 dark:bg-sky-800/80 dark:text-sky-100',
      dot: 'bg-sky-500',
    };
  }

  if (dept.includes('eng') || dept.includes('dev')) {
    return {
      container:
        'bg-indigo-50 text-indigo-900 border-indigo-200 hover:border-indigo-300 dark:bg-indigo-950/40 dark:text-indigo-200 dark:border-indigo-800/60 dark:hover:border-indigo-700 shadow-xs',
      tag: 'bg-indigo-200/80 text-indigo-900 dark:bg-indigo-800/80 dark:text-indigo-100',
      dot: 'bg-indigo-500',
    };
  }

  if (priority === 'high') {
    return {
      container:
        'bg-amber-50 text-amber-900 border-amber-200 hover:border-amber-300 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800/60 dark:hover:border-amber-700 shadow-xs',
      tag: 'bg-amber-200/80 text-amber-900 dark:bg-amber-800/80 dark:text-amber-100',
      dot: 'bg-amber-500',
    };
  }

  // Default clean cyan/teal
  return {
    container:
      'bg-cyan-50 text-cyan-900 border-cyan-200 hover:border-cyan-300 dark:bg-cyan-950/40 dark:text-cyan-200 dark:border-cyan-800/60 dark:hover:border-cyan-700 shadow-xs',
    tag: 'bg-cyan-200/80 text-cyan-900 dark:bg-cyan-800/80 dark:text-cyan-100',
    dot: 'bg-cyan-500',
  };
}

// Convert YYYY-MM-DD or ISO string to standard midnight Date object
function parseLocalDate(dateStr: string | null): Date | null {
  if (!dateStr) return null;
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    return new Date(parseInt(match[1], 10), parseInt(match[2], 10) - 1, parseInt(match[3], 10));
  }
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function formatDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function TaskCalendarView({
  tasks,
  onTaskClick,
  onCreateTask,
  canCreateTask = true,
}: TaskCalendarViewProps) {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [currentDate, setCurrentDate] = useState<Date>(today);
  const [calendarMode, setCalendarMode] = useState<'month' | 'week' | 'day'>('month');
  const [hoveredTask, setHoveredTask] = useState<CalendarTask | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number; showBelow?: boolean } | null>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleMouseEnterTask = (e: React.MouseEvent, task: CalendarTask) => {
    clearCloseTimeout();
    const rect = e.currentTarget.getBoundingClientRect();
    const showBelow = rect.top < 180;
    setHoveredTask(task);
    setTooltipPos({
      x: Math.min(window.innerWidth - 320, Math.max(16, rect.left + rect.width / 2 - 140)),
      y: showBelow ? rect.bottom + 6 : rect.top - 6,
      showBelow,
    });
  };

  const handleMouseLeaveTask = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setHoveredTask(null);
      setTooltipPos(null);
    }, 250);
  };

  const handleMouseEnterTooltip = () => {
    clearCloseTimeout();
  };

  const handleMouseLeaveTooltip = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setHoveredTask(null);
      setTooltipPos(null);
    }, 200);
  };

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  // Navigation handlers
  const handlePrev = () => {
    if (calendarMode === 'month') {
      setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    } else if (calendarMode === 'week') {
      const d = new Date(currentDate);
      d.setDate(d.getDate() - 7);
      setCurrentDate(d);
    } else {
      const d = new Date(currentDate);
      d.setDate(d.getDate() - 1);
      setCurrentDate(d);
    }
  };

  const handleNext = () => {
    if (calendarMode === 'month') {
      setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    } else if (calendarMode === 'week') {
      const d = new Date(currentDate);
      d.setDate(d.getDate() + 7);
      setCurrentDate(d);
    } else {
      const d = new Date(currentDate);
      d.setDate(d.getDate() + 1);
      setCurrentDate(d);
    }
  };

  const handleToday = () => {
    setCurrentDate(today);
  };

  // Build Month Grid Data
  const monthWeeks = useMemo(() => {
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    // Monday = 0, Sunday = 6
    const startDayOfWeek = (firstDayOfMonth.getDay() + 6) % 7;

    const startDate = new Date(firstDayOfMonth);
    startDate.setDate(startDate.getDate() - startDayOfWeek);

    const weeks: Array<
      Array<{
        date: Date;
        dateKey: string;
        isCurrentMonth: boolean;
        isToday: boolean;
      }>
    > = [];

    const curr = new Date(startDate);
    for (let w = 0; w < 6; w++) {
      const weekDays = [];
      for (let d = 0; d < 7; d++) {
        const cellDate = new Date(curr);
        weekDays.push({
          date: cellDate,
          dateKey: formatDateKey(cellDate),
          isCurrentMonth: cellDate.getMonth() === currentMonth,
          isToday: cellDate.getTime() === today.getTime(),
        });
        curr.setDate(curr.getDate() + 1);
      }
      weeks.push(weekDays);

      // If we already completed the month and wrapped onto next week, stop at 5 or 6 rows
      if (w >= 4 && curr.getMonth() !== currentMonth) {
        break;
      }
    }
    return weeks;
  }, [currentYear, currentMonth, today]);

  // Prepared tasks with normalized timestamps
  const preparedTasks = useMemo(() => {
    return tasks.map((task) => {
      let start = parseLocalDate(task.start_date);
      let due = parseLocalDate(task.due_date);

      if (!start && due) start = due;
      if (!due && start) due = start;

      if (start && due && start.getTime() > due.getTime()) {
        const temp = start;
        start = due;
        due = temp;
      }

      return {
        ...task,
        parsedStart: start,
        parsedDue: due,
        tag: getTaskTag(task),
        colorStyle: getTaskColorStyle(task),
      };
    });
  }, [tasks]);

  // Compute multi-day task segments for each week row in Month View
  const weekRowSegments = useMemo(() => {
    return monthWeeks.map((week) => {
      const weekStart = week[0].date;
      const weekEnd = week[6].date;
      const weekStartTime = weekStart.getTime();
      const weekEndTime = weekEnd.getTime();

      // Find tasks active in this week
      const activeInWeek = preparedTasks.filter((t) => {
        if (!t.parsedStart || !t.parsedDue) return false;
        return t.parsedDue.getTime() >= weekStartTime && t.parsedStart.getTime() <= weekEndTime;
      });

      // Map to column spans (0 to 6)
      const mapped = activeInWeek.map((t) => {
        const startTime = Math.max(t.parsedStart!.getTime(), weekStartTime);
        const dueTime = Math.min(t.parsedDue!.getTime(), weekEndTime);

        const startDiffDays = Math.round((startTime - weekStartTime) / (1000 * 60 * 60 * 24));
        const dueDiffDays = Math.round((dueTime - weekStartTime) / (1000 * 60 * 60 * 24));

        const startCol = Math.max(0, Math.min(6, startDiffDays));
        const endCol = Math.max(startCol, Math.min(6, dueDiffDays));
        const span = endCol - startCol + 1;

        const continuesFromPrev = t.parsedStart!.getTime() < weekStartTime;
        const continuesToNext = t.parsedDue!.getTime() > weekEndTime;

        return {
          task: t,
          startCol,
          endCol,
          span,
          continuesFromPrev,
          continuesToNext,
          duration: t.parsedDue!.getTime() - t.parsedStart!.getTime(),
        };
      });

      // Sort by start column first, then by duration descending
      mapped.sort((a, b) => {
        if (a.startCol !== b.startCol) return a.startCol - b.startCol;
        return b.span - a.span;
      });

      // Lane allocation for non-overlapping stacked bars
      const lanes: Array<typeof mapped> = [];
      mapped.forEach((item) => {
        let placed = false;
        for (let l = 0; l < lanes.length; l++) {
          const conflict = lanes[l].some(
            (existing) =>
              !(item.endCol < existing.startCol || item.startCol > existing.endCol)
          );
          if (!conflict) {
            lanes[l].push(item);
            placed = true;
            break;
          }
        }
        if (!placed) {
          lanes.push([item]);
        }
      });

      return {
        week,
        lanes,
        totalTasksInWeek: mapped.length,
      };
    });
  }, [monthWeeks, preparedTasks]);

  // Current Week data for Week Mode
  const currentWeekDays = useMemo(() => {
    const dayOfWeek = (currentDate.getDay() + 6) % 7;
    const weekStart = new Date(currentDate);
    weekStart.setDate(weekStart.getDate() - dayOfWeek);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(weekStart);
      d.setDate(d.getDate() + i);
      days.push({
        date: d,
        dateKey: formatDateKey(d),
        dayName: DAYS_OF_WEEK[i],
        isToday: d.getTime() === today.getTime(),
        activeTasks: preparedTasks.filter((t) => {
          if (!t.parsedStart || !t.parsedDue) return false;
          const time = d.getTime();
          return time >= t.parsedStart.getTime() && time <= t.parsedDue.getTime();
        }),
      });
    }
    return days;
  }, [currentDate, preparedTasks, today]);

  // Current Day tasks for Day Mode
  const currentDayTasks = useMemo(() => {
    const targetTime = currentDate.getTime();
    return preparedTasks.filter((t) => {
      if (!t.parsedStart || !t.parsedDue) return false;
      return targetTime >= t.parsedStart.getTime() && targetTime <= t.parsedDue.getTime();
    });
  }, [currentDate, preparedTasks]);

  const yearOptions = useMemo(() => {
    const baseYear = today.getFullYear();
    return [baseYear - 2, baseYear - 1, baseYear, baseYear + 1, baseYear + 2, baseYear + 3];
  }, [today]);

  return (
    <div className="space-y-4">
      {/* CALENDAR CONTROLS & HEADER */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900/70 border border-slate-200/90 dark:border-zinc-800/80 shadow-xs">
        {/* Left: Navigation and Month / Year Selection */}
        <div className="flex items-center flex-wrap gap-2.5">
          <div className="flex items-center bg-slate-100 dark:bg-zinc-800 p-1 rounded-xl border border-slate-200 dark:border-zinc-700">
            <button
              onClick={handlePrev}
              type="button"
              className="p-1.5 rounded-lg text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-zinc-700 transition-colors cursor-pointer"
              title="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleToday}
              type="button"
              className="px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer"
            >
              Today
            </button>
            <button
              onClick={handleNext}
              type="button"
              className="p-1.5 rounded-lg text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-zinc-700 transition-colors cursor-pointer"
              title="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Month Dropdown */}
          <select
            value={currentMonth}
            onChange={(e) => setCurrentDate(new Date(currentYear, parseInt(e.target.value, 10), 1))}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-xs font-bold text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
          >
            {MONTH_NAMES.map((m, idx) => (
              <option key={m} value={idx}>
                {m}
              </option>
            ))}
          </select>

          {/* Year Dropdown */}
          <select
            value={currentYear}
            onChange={(e) => setCurrentDate(new Date(parseInt(e.target.value, 10), currentMonth, 1))}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-xs font-bold text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
          >
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          {/* Current Period Label */}
          <div className="hidden sm:flex items-center gap-1.5 pl-2 text-sm font-black text-slate-900 dark:text-white">
            <CalendarIcon className="w-4 h-4 text-indigo-500" />
            <span>
              {MONTH_NAMES[currentMonth]} {currentYear}
            </span>
          </div>
        </div>

        {/* Right: View Granularity Switcher & Task Count */}
        <div className="flex items-center justify-between md:justify-end gap-2.5">
          <div className="text-xs font-medium text-slate-500 dark:text-zinc-400 hidden lg:block">
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              {preparedTasks.length}
            </span>{' '}
            active tasks
          </div>

          <div className="flex items-center bg-slate-100 dark:bg-zinc-800 p-1 rounded-xl border border-slate-200 dark:border-zinc-700">
            <button
              onClick={() => setCalendarMode('month')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                calendarMode === 'month'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setCalendarMode('week')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                calendarMode === 'week'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setCalendarMode('day')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                calendarMode === 'day'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              Day
            </button>
          </div>
        </div>
      </div>

      {/* VIEW RENDER 1: MONTH VIEW (Design Matching User's Image) */}
      {calendarMode === 'month' && (
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <div className="min-w-[640px]">
          {/* Day of Week Headers */}
          <div className="grid grid-cols-7 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-900/60 text-center">
            {DAYS_OF_WEEK.map((day, idx) => (
              <div
                key={day}
                className={`py-2.5 text-[11px] font-extrabold tracking-wider ${
                  idx >= 5
                    ? 'text-slate-400 dark:text-zinc-500'
                    : 'text-slate-600 dark:text-zinc-400'
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Month Weeks Container */}
          <div className="divide-y divide-slate-200 dark:divide-zinc-800/80">
            {weekRowSegments.map((row, wIdx) => (
              <div key={wIdx} className="relative min-h-[110px] sm:min-h-[130px] flex flex-col">
                {/* 7 Day Cell Backgrounds and Numbers */}
                <div className="grid grid-cols-7 absolute inset-0 pointer-events-none divide-x divide-slate-100 dark:divide-zinc-900">
                  {row.week.map((cell) => (
                    <div
                      key={cell.dateKey}
                      className={`h-full p-1.5 transition-colors ${
                        !cell.isCurrentMonth
                          ? 'bg-slate-50/40 dark:bg-zinc-950/40'
                          : cell.isToday
                          ? 'bg-indigo-50/30 dark:bg-indigo-950/15'
                          : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-semibold inline-flex items-center justify-center ${
                            cell.isToday
                              ? 'w-6 h-6 rounded-full bg-indigo-600 text-white font-black shadow-xs'
                              : cell.isCurrentMonth
                              ? 'text-slate-700 dark:text-zinc-300'
                              : 'text-slate-300 dark:text-zinc-600'
                          }`}
                        >
                          {cell.date.getDate()}
                        </span>

                        {canCreateTask && onCreateTask && (
                          <button
                            type="button"
                            onClick={() => onCreateTask(cell.dateKey)}
                            className="pointer-events-auto opacity-0 group-hover:opacity-100 hover:opacity-100 p-0.5 rounded text-slate-400 hover:text-indigo-600 dark:text-zinc-600 dark:hover:text-indigo-400 transition-opacity cursor-pointer"
                            title={`Create task on ${cell.dateKey}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Date numbers spacer */}
                <div className="h-7 w-full shrink-0" />

                {/* Multi-Day Task Bars Lanes */}
                <div className="relative z-10 flex-1 flex flex-col gap-1.5 pb-2 px-1">
                  {row.lanes.map((lane, lIdx) => (
                    <div key={lIdx} className="grid grid-cols-7 gap-1">
                      {lane.map((item) => {
                        const { task, startCol, span, continuesFromPrev, continuesToNext } = item;
                        return (
                          <div
                            key={task.id}
                            style={{
                              gridColumnStart: startCol + 1,
                              gridColumnEnd: `span ${span}`,
                            }}
                            onClick={() => onTaskClick?.(task)}
                            onMouseEnter={(e) => handleMouseEnterTask(e, task)}
                            onMouseLeave={handleMouseLeaveTask}
                            className={`group relative flex items-center gap-1.5 px-2 py-1 text-xs cursor-pointer select-none border transition-all ${
                              task.colorStyle.container
                            } ${
                              continuesFromPrev ? 'rounded-l-none border-l-0' : 'rounded-lg'
                            } ${
                              continuesToNext ? 'rounded-r-none border-r-0' : 'rounded-lg'
                            } hover:shadow-md hover:scale-[1.008]`}
                          >
                            {/* Department / Category Tag Badge (like CRE-18, MKT-24, ENG-39) */}
                            <span
                              className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-extrabold tracking-tight ${task.colorStyle.tag}`}
                            >
                              {task.tag}
                            </span>

                            {/* Task Title */}
                            <span className="font-semibold truncate min-w-0 flex-1">
                              {task.title}
                            </span>

                            {/* Status indicator dot */}
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${task.colorStyle.dot}`}
                              title={task.status}
                            />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW RENDER 2: WEEK VIEW */}
      {calendarMode === 'week' && (
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-7 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-zinc-800 min-h-[380px]">
            {currentWeekDays.map((col) => (
              <div
                key={col.dateKey}
                className={`p-3 flex flex-col ${
                  col.isToday ? 'bg-indigo-50/20 dark:bg-indigo-950/15' : ''
                }`}
              >
                {/* Column Day Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-zinc-800/80 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-black ${
                        col.isToday
                          ? 'w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center'
                          : 'text-slate-800 dark:text-zinc-200'
                      }`}
                    >
                      {col.date.getDate()}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 dark:text-zinc-400">
                      {col.dayName}
                    </span>
                  </div>

                  {canCreateTask && onCreateTask && (
                    <button
                      type="button"
                      onClick={() => onCreateTask(col.dateKey)}
                      className="p-1 rounded-lg text-slate-400 hover:text-indigo-600 dark:text-zinc-500 dark:hover:text-indigo-400 transition-colors cursor-pointer"
                      title="Add task for this day"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Day Tasks List */}
                <div className="flex-1 space-y-2">
                  {col.activeTasks.length === 0 ? (
                    <div className="h-full flex items-center justify-center py-8 text-center text-slate-400 dark:text-zinc-600 text-[11px]">
                      No deliverables
                    </div>
                  ) : (
                    col.activeTasks.map((task) => (
                      <div
                        key={task.id}
                        onClick={() => onTaskClick?.(task)}
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all hover:scale-[1.02] ${task.colorStyle.container}`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-black ${task.colorStyle.tag}`}
                          >
                            {task.tag}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">
                            {task.priority}
                          </span>
                        </div>
                        <p className="font-bold line-clamp-2">{task.title}</p>
                        {task.assignee_name && (
                          <div className="flex items-center gap-1.5 mt-2 text-[10px] text-slate-500 dark:text-zinc-400">
                            <User className="w-3 h-3 text-slate-400" />
                            <span className="truncate">{task.assignee_name}</span>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW RENDER 3: DAY VIEW */}
      {calendarMode === 'day' && (
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-zinc-800">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                {MONTH_NAMES[currentDate.getMonth()]} {currentDate.getDate()},{' '}
                {currentDate.getFullYear()}
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Detailed timeline and active deliverables for this day
              </p>
            </div>

            {canCreateTask && onCreateTask && (
              <button
                type="button"
                onClick={() => onCreateTask(formatDateKey(currentDate))}
                className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create Task</span>
              </button>
            )}
          </div>

          {currentDayTasks.length === 0 ? (
            <div className="py-16 text-center text-slate-400 dark:text-zinc-600 space-y-2">
              <CalendarIcon className="w-10 h-10 mx-auto text-slate-300 dark:text-zinc-700" />
              <p className="text-sm font-bold text-slate-700 dark:text-zinc-300">
                No tasks scheduled for this day
              </p>
              <p className="text-xs">Select another date or click Create Task to plan deliverables.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentDayTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => onTaskClick?.(task)}
                  className={`p-4 rounded-2xl border text-xs cursor-pointer transition-all hover:scale-[1.01] ${task.colorStyle.container}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-black ${task.colorStyle.tag}`}
                    >
                      {task.tag}
                    </span>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider">
                      {task.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold mb-1.5">{task.title}</h3>

                  {task.description && (
                    <p className="text-xs opacity-80 line-clamp-2 mb-3">{task.description}</p>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-zinc-800/60 text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        {task.start_date ? formatDate(task.start_date, 'short') : 'No start'} –{' '}
                        {task.due_date ? formatDate(task.due_date, 'short') : 'No deadline'}
                      </span>
                    </div>

                    {task.assignee_name && (
                      <div className="flex items-center gap-1 font-semibold">
                        <User className="w-3.5 h-3.5" />
                        <span>{task.assignee_name}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* FLOATING HOVER TOOLTIP (Clickable & Hoverable) */}
      {hoveredTask && tooltipPos && (
        <div
          style={{
            position: 'fixed',
            left: `${tooltipPos.x}px`,
            top: `${tooltipPos.y}px`,
            transform: tooltipPos.showBelow ? 'translateY(0)' : 'translateY(-100%)',
          }}
          onMouseEnter={handleMouseEnterTooltip}
          onMouseLeave={handleMouseLeaveTooltip}
          onClick={(e) => {
            e.stopPropagation();
            onTaskClick?.(hoveredTask);
          }}
          className="z-50 pointer-events-auto cursor-pointer w-72 p-3.5 rounded-2xl bg-slate-900/95 dark:bg-zinc-900/95 backdrop-blur-md text-white shadow-2xl border border-slate-700 hover:border-indigo-500/60 dark:border-zinc-700 dark:hover:border-indigo-500/60 space-y-2.5 transition-all hover:scale-[1.01] animate-in fade-in duration-150 group"
          title="Click to view deliverable details"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 font-extrabold text-[10px] tracking-wide">
              {getTaskTag(hoveredTask)}
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {hoveredTask.priority}
            </span>
          </div>

          <h4 className="text-xs font-bold leading-tight group-hover:text-indigo-300 transition-colors">
            {hoveredTask.title}
          </h4>

          <div className="space-y-1 text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>
                {hoveredTask.start_date ? formatDate(hoveredTask.start_date, 'short') : 'No start'} –{' '}
                {hoveredTask.due_date ? formatDate(hoveredTask.due_date, 'short') : 'No due date'}
              </span>
            </div>

            {hoveredTask.department_name && (
              <div className="flex items-center gap-1.5">
                <Briefcase className="w-3 h-3 text-slate-400" />
                <span>{hoveredTask.department_name}</span>
              </div>
            )}

            {hoveredTask.assignee_name && (
              <div className="flex items-center gap-1.5">
                <User className="w-3 h-3 text-slate-400" />
                <span>{hoveredTask.assignee_name}</span>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-800 dark:border-zinc-800 text-[11px] text-indigo-400 group-hover:text-indigo-300 font-bold flex items-center justify-between transition-colors">
            <span>Click to open deliverable</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      )}
    </div>
  );
}
