import { TrackModalView } from "./components";
import { useTrackModalContext } from "./components/track-modal-view/track-modal-context.tsx";
import { TrackForm } from "./components";
import { TrackWithoutId } from "../types";
import { useAddTrackToCell } from "./hooks/use-add-track-to-cell.tsx";


export function AddTrackToCellModal({
    createTrack,
}: {
    createTrack: (track: TrackWithoutId) => Promise<void>;
}) {

    const { closeModal, isOpenModal, selectedCell, } = useTrackModalContext();

    const { formData, handleSubmit, handleInputChange, } = useAddTrackToCell({
        createTrack,
        onSubmit: closeModal,
        selectedCell,
    });

    if (!isOpenModal) return null;

    return (
        <TrackModalView
            title="Add track to cell"
            closeModal={closeModal}
        >
            <TrackForm
                submitTest="Add track"
                formData={formData}
                onSubmit={handleSubmit}
                onInputChange={handleInputChange}
                onCancel={closeModal}
                disabled={{
                    task: true,
                    date: true,
                }}
            />
        </TrackModalView>
    );
}
