import React from "react";
import styles from "./track-table.module.css";
import { Track } from "../../types";


type PropsType = {
    track: Track;
    actions: React.ReactNode;
}

export function TrackTable(props: PropsType) {
    const { track, actions } = props;

    return (
        <div className={styles.track}>
            <div className={styles.trackContent}>
                <span className={styles.trackName}>{track.name}</span>
                <span className={styles.trackHours}>{track.hours}h</span>
            </div>
            <div className={styles.trackActions}>
                {actions}
            </div>
        </div>
    );
}