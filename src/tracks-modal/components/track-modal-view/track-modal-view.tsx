import styles from "./track-modal.module.css";


export function TrackModalView({
    closeModal,
    children,
    isEdit,
}: {
    closeModal: () => void,
    children: React.ReactNode,
    isEdit: boolean,
}) {

    return (
        <div className={styles.modalOverlay} onClick={() => closeModal()}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <h2>{isEdit ? 'Edit Track' : 'Add Track'}</h2>
                {children}
            </div>
        </div>
    );
}
