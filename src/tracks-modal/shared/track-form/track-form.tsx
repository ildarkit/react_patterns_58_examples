import { TrackWithoutId } from "../../../types";
import styles from "./track-form.module.css";


type TrackFormPropsType = {
    submitTest?: string;
    formData: TrackWithoutId;
    onSubmit: (e: React.FormEvent) => void;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onCancel: () => void;
    disabled?: {
        name?: boolean;
        task?: boolean;
        hours?: boolean;
        date?: boolean;
    },
}

export function TrackForm(props: TrackFormPropsType) {
    const {
        formData,
        onInputChange,
        onSubmit,
        submitTest = "Add track",
        onCancel,
        disabled = {},
    } = props;

    return (
        <form onSubmit={onSubmit} className={styles.form}>
            <div className={styles.formGroup}>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={onInputChange}
                    required
                    disabled={disabled.name}
                />
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="task">Task:</label>
                <input
                    type="text"
                    id="task"
                    name="task"
                    value={formData.task}
                    onChange={onInputChange}
                    required
                    disabled={disabled.task}
                />
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="hours">Hours:</label>
                <input
                    type="number"
                    id="hours"
                    name="hours"
                    value={formData.hours}
                    onChange={onInputChange}
                    min="0"
                    step="0.5"
                    required
                    disabled={disabled.hours}
                />
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="date">Date:</label>
                <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={onInputChange}
                    required
                    disabled={disabled.date}
                />
            </div>

            <div className={styles.buttonGroup}>
                <button type="submit" className={styles.button}>
                    {submitTest}
                </button>
                <button
                    type="button"
                    className={styles.button}
                    onClick={() => onCancel()}
                    style={{backgroundColor: '#6c757d'}}
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}