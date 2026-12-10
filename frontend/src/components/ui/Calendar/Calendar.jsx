import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Calendar.module.css';

const DAYS_OF_WEEK = ['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'];

const MONTH_NAMES = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const MAX_MONTHS_AHEAD = 15;

export default function Calendar({
  mode = 'view', // view || picker
  availabilityData = {}, // Map date to status, ex: { 1: 'booked', 2: 'available' }
  subtitle = 'Ketersediaan ruangan pada bulan ini',
  onDateSelect,
}) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const today = new Date();

  const minDate = new Date(today.getFullYear(), today.getMonth(), 1);
  const maxDate = new Date(
    today.getFullYear(),
    today.getMonth() + MAX_MONTHS_AHEAD,
    1
  );

  const isPreviousDisabled =
    year === minDate.getFullYear() && month === minDate.getMonth();

  const isNextDisabled =
    year === maxDate.getFullYear() && month === maxDate.getMonth();

  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handlePrevMonth = () => {
    if (isPreviousDisabled) return;

    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    if (isNextDisabled) return;

    setCurrentDate(new Date(year, month + 1, 1));
  };

  const cells = [];

  // Empty cells offset at the start of the month
  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push({
      key: `empty-${i}`,
      isEmpty: true,
    });
  }

  // Date cells
  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const sudahLewat =
      new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const status =
      availabilityData[dateKey] || (sudahLewat ? null : 'available');

    cells.push({
      key: `day-${day}`,
      day,
      status,
      isToday:
        day === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear(),
      isEmpty: false,
    });
  }

  return (
    <div className={styles.calendarContainer}>
      <div className={styles.header}>
        <div className={styles.monthTitleRow}>
          <h3>{`${MONTH_NAMES[month]} ${year}`}</h3>

          <div className={styles.navButtons}>
            <button
              type="button"
              className={styles.navButton}
              onClick={handlePrevMonth}
              disabled={isPreviousDisabled}
              aria-label="Bulan Sebelumnya"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              className={styles.navButton}
              onClick={handleNextMonth}
              disabled={isNextDisabled}
              aria-label="Bulan Berikutnya"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {subtitle && <p>{subtitle}</p>}
      </div>

      {/* Calendar Grid */}
      <div className={styles.gridTable}>
        {/* Day Header */}
        <div className={styles.weekHeader}>
          {DAYS_OF_WEEK.map((day) => (
            <div key={day} className={styles.weekDayCell}>
              {day}
            </div>
          ))}
        </div>

        {/* Date Body */}
        <div className={styles.daysGrid}>
          {cells.map((cell) => {
            if (cell.isEmpty) {
              return <div key={cell.key} className={styles.emptyCell} />;
            }

            const cellClasses = [styles.dayCell];

            if (cell.status === 'available') {
              cellClasses.push(styles.availableBg);
            }

            if (cell.status === 'booked') {
              cellClasses.push(styles.bookedBg);
            }

            if (mode === 'picker' && cell.status === 'available') {
              cellClasses.push(styles.interactive);
            }

            return (
              <div
                key={cell.key}
                className={cellClasses.join(' ')}
                onClick={() => {
                  if (
                    mode === 'picker' &&
                    cell.status === 'available' &&
                    onDateSelect
                  ) {
                    onDateSelect(new Date(year, month, cell.day));
                  }
                }}
              >
                <span
                  className={
                    cell.isToday ? styles.todayBadge : styles.dayNumber
                  }
                >
                  {cell.day}
                </span>

                {cell.status && (
                  <span
                    className={`${styles.statusDot} ${
                      cell.status === 'available'
                        ? styles.dotAvailable
                        : styles.dotBooked
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Status legend (mode view only) */}
      {mode === 'view' && (
        <div className={styles.legend}>
          <span className={styles.legendTitle}>Sesi:</span>

          <div className={styles.legendItem}>
            <span className={`${styles.legendDot} ${styles.dotAvailable}`} />
            <span>Tersedia</span>
          </div>

          <div className={styles.legendItem}>
            <span className={`${styles.legendDot} ${styles.dotBooked}`} />
            <span>Terisi</span>
          </div>
        </div>
      )}
    </div>
  );
}
