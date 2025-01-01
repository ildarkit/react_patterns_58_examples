import React from "react";


export type PropsType = {
    task: string;
    days: React.ReactNode;
    getTaskTotal: (task: string) => number;
}

export function TracksTaskRow(props: PropsType) {
    const { task, days, getTaskTotal } = props;

    return (
        <tr key={task}>
            <td>{task}</td>
            {days}
            <td>{getTaskTotal(task)}</td>
        </tr>
    );
}