import { Track } from "../../types";
import styles from "./tracks-cell.module.css";


type PropsType = {
    task: string;
    day: number;
    tracks: React.ReactNode;
    getDayTracks: (day: number, task: string) => Track[];
    onCellClick: (day: number, task: string) => void;
}

export function TracksCell(props: PropsType) {
    const { tracks, day, task, getDayTracks, onCellClick } = props;

    return (
        <td
            key={`${day}-${task}`}
            className={styles.cell}
            onClick={() => onCellClick(day, task)}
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