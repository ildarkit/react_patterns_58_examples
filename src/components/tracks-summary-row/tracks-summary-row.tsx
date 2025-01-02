export type PropsType = {
    getVisibleDays: () => number[];
    getMonthTotal: () => number;
    getDayTotal: (day: number) => number;
}

export function TracksSummaryRow(props: PropsType) {
    const { getVisibleDays, getMonthTotal, getDayTotal } = props;

    return (
        <tr>
            <td>Total</td>
            {getVisibleDays().map(day => (
                <td key={`total-${day}`}>{getDayTotal(day)}</td>
            ))}
            <td>{getMonthTotal()}</td>
        </tr>
    );
}