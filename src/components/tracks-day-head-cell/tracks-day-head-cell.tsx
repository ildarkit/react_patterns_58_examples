import styles from "./tracks-day-head-cell.module.css";


type PropsType = {
    day: number;
    selectedMonth: number;
    selectedYear: number;
    currentDayRef: React.RefObject<HTMLTableCellElement>;
}

export function TracksDayHeadCell(props: PropsType) {
    const { selectedMonth, selectedYear, day, currentDayRef, } = props;

    const date = new Date(selectedYear, selectedMonth, day);
    const weekDay =  date.toLocaleDateString('en-US', { weekday: 'short' });

    const isCurrentDay =
        new Date().getDate() === day &&
        new Date().getMonth() === selectedMonth &&
        new Date().getFullYear() === selectedYear;
    return (
        <th
            key={day}
            ref={isCurrentDay ? currentDayRef : null}
            className={isCurrentDay ? styles.currentDay : undefined}
        >
            <div className={styles.dayHeader}>
                <span>{day}</span>
                <span className={styles.weekday}>{weekDay}</span>
            </div>
        </th>
    );
}