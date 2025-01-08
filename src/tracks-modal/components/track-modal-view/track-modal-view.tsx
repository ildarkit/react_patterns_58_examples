import styles from "./track-modal.module.css";


export function TrackModalView({
    closeModal,
    children,
    title,
}: {
    closeModal: () => void,
    children: React.ReactNode,
    title: string,
}) {

    return (
        <div className={styles.modalOverlay} onClick={() => closeModal()}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <h2>{title}</h2>
                {children}
            </div>
        </div>
    );
}
