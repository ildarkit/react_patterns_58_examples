import styles from "./tracks-table.module.css";

type PropsType = {
    tableContainerRef: React.RefObject<HTMLDivElement>;
    days: React.ReactNode;
    children: React.ReactNode;
}

export function TracksTable(props: PropsType) {
    const { tableContainerRef, days, children } = props;

    return (
        <div className={styles.tableContainer} ref={tableContainerRef}>
            <table className={styles.table}>
                <thead>
                <tr>
                    <th>Task</th>
                    {days}
                    <th>Total</th>
                </tr>
                </thead>
                <tbody>
                {children}
                </tbody>
            </table>
        </div>
    );
}