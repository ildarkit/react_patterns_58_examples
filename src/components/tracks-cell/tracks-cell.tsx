import React from "react";
import { Track } from "../../App";
import styles from "./tracks-cell.module.css";

export type PropsType = {
    task: string;
    day: number;
    tracks: React.ReactNode;
    getDayTracks: (day: number, task: string) => Track[];
    handleCellClick: (day: number, task: string) => void;
}

export function TracksCell(props: PropsType) {
    const { tracks, day, task, getDayTracks, handleCellClick } = props;

    return (
        <td
            key={`${day}-${task}`}
            className={styles.cell}
            onClick={() => handleCellClick(day, task)}
        >
            {(() => {
                const dayTracks = getDayTracks(day, task);

                if (dayTracks.length === 0) {
                    return <div className={styles.emptyCell}>-</div>;
                }

                return (
                    <div className={styles.trackList}>{tracks}</div>
                );
            })()}
        </td>
    );
}