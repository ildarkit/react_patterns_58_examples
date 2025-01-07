import styles from "./track-modal.module.css";
import { trackModalContext } from "./track-modal-context.tsx";
import { useContext } from "react";
import { Track } from "../../../types";
import { useTrackForm } from "../../hooks/use-track-form.tsx";


type TrackModalPropsType = {
    selectedMonth: number;
    selectedYear: number;
    createTrack: (track: Omit<Track, 'id'>) => void;
    updateTrack: (track: Track) => void;
};

export function TrackModal(props: TrackModalPropsType) {
    const { selectedMonth, selectedYear, updateTrack, createTrack, } = props;

    const context = useContext(trackModalContext);

    if (!context) {
        throw new Error("useTrackModal must be used within the trackModalProvider");
    }

    const { selectedTrack, closeModal, isOpenModal, selectedCell, } = context;

    const {
        formData,
        handleInputChange,
        handleSubmit,
    } = useTrackForm({ selectedCell, selectedTrack, updateTrack, createTrack, selectedMonth, selectedYear });

    if (!isOpenModal) return null;

    return (
        <div className={styles.modalOverlay} onClick={() => closeModal()}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <h2>{selectedTrack ? 'Edit Track' : 'Add Track'}</h2>
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name">Name:</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="task">Task:</label>
                        <input
                            type="text"
                            id="task"
                            name="task"
                            value={formData.task}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="hours">Hours:</label>
                        <input
                            type="number"
                            id="hours"
                            name="hours"
                            value={formData.hours}
                            onChange={handleInputChange}
                            min="0"
                            step="0.5"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="date">Date:</label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className={styles.buttonGroup}>
                        <button type="submit" className={styles.button}>
                            {selectedTrack ? 'Update' : 'Add'} Track
                        </button>
                        <button
                            type="button"
                            className={styles.button}
                            onClick={() => closeModal()}
                            style={{ backgroundColor: '#6c757d' }}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
