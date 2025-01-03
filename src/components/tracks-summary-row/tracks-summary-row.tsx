type PropsType = {
    visibleDays: number[];
    getMonthTotal: () => number;
    getDayTotal: (day: number) => number;
}

export function TracksSummaryRow(props: PropsType) {
    const { visibleDays, getMonthTotal, getDayTotal } = props;

    return (
        <tr>
            <td>Total</td>
            {visibleDays.map(day => (
                <td key={`total-${day}`}>{getDayTotal(day)}</td>
            ))}
            <td>{getMonthTotal()}</td>
        </tr>
    );
}