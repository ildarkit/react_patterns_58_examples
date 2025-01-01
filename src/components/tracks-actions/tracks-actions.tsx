import React from "react";
import { Track } from "../../App";
import styles from "./tracks-actions.module.css";

export type PropsType = {
    track: Track;
    handleUpdateTrack: (event: React.MouseEvent, track: Track) => void;
    handleDeleteTrack: (event: React.MouseEvent, trackId: string) => void;
}

export function TracksActions(props: PropsType) {
    const { track, handleUpdateTrack, handleDeleteTrack } = props;

    return (
        <>
            <button
                className={styles.actionButton}
                onClick={(e) => handleUpdateTrack(e, track)}
                title="Edit"
            >
                ✎
            </button>
            <button
                className={`${styles.actionButton} ${styles.deleteButton}`}
                onClick={(e) => handleDeleteTrack(e, track.id)}
                title="Delete"
            >
                ×
            </button>
        </>
    );
}