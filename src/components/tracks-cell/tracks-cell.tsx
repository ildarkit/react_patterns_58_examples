import React from "react";
import { Track } from "../../App";
import styles from "./tracks-cell.module.css";

export type PropsType = {
    actions: React.ReactNode;
    day: number;
    task: string;
    getDayTracks: (day: number, task: string) => Track[];
    handleCellClick: (day: number, task: string) => void;
}

export function TracksCell(props: PropsType) {
    const { actions, day, task, getDayTracks, handleCellClick } = props;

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
                    <div className={styles.trackList}>
                        {dayTracks.map(track => (
                            <div key={track.id} className={styles.track}>
                                <div className={styles.trackContent}>
                                    <span className={styles.trackName}>{track.name}</span>
                                    <span className={styles.trackHours}>{track.hours}h</span>
                                </div>
                                <div className={styles.trackActions}>
                                    {actions}
                                </div>
                            </div>
                        ))}
                    </div>
                );
            })()}
        </td>
    );
}