import styles from "./tracks-table.module.css";
import React, { useEffect, useRef } from "react";

type PropsType = {
    renderDays: (ref: React.RefObject<HTMLTableCellElement>) => React.ReactNode;
    tasks: string[];
    renderTask: (task: string) => React.ReactNode;
    summary: React.ReactNode;
}

export function TracksTable(props: PropsType) {
    const { renderDays, tasks, renderTask, summary } = props;

    const tableContainerRef = useRef<HTMLDivElement>(null);
    const currentDayRef = useRef<HTMLTableCellElement>(null);

    useEffect(() => {
        if (currentDayRef.current && tableContainerRef.current) {
            const container = tableContainerRef.current;
            const cell = currentDayRef.current;
            const containerWidth = container.offsetWidth;
            const cellLeft = cell.offsetLeft;
            const cellWidth = cell.offsetWidth;

            // Center the current day in the container
            container.scrollLeft = cellLeft - (containerWidth / 2) + (cellWidth / 2);
        }
    }, []);

    return (
        <div className={styles.tableContainer} ref={tableContainerRef}>
            <table className={styles.table}>
                <thead>
                <tr>
                    <th>Task</th>
                    {renderDays(currentDayRef)}
                    <th>Total</th>
                </tr>
                </thead>
                <tbody>
                {tasks.map((task) => renderTask(task))}
                {summary}
                </tbody>
            </table>
        </div>
    );
}