import { Track } from "../../types";
import styles from "./tracks-actions.module.css";


type PropsType = {
    track: Track;
    onUpdateTrack: (track: Track) => void;
    onDeleteTrack: (trackId: string) => void;
}

export function TracksActions(props: PropsType) {
    const { track, onUpdateTrack, onDeleteTrack } = props;

    return (
        <>
            <button
                className={styles.actionButton}
                onClick={(e) => {
                    e.stopPropagation();
                    onUpdateTrack(track)
                }}
                title="Edit"
            >
                ✎
            </button>
            <button
                className={`${styles.actionButton} ${styles.deleteButton}`}
                onClick={(e) => {
                    e.stopPropagation();
                    onDeleteTrack(track.id)
                }}
                title="Delete"
            >
                ×
            </button>
        </>
    );
}