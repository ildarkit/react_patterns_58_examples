import { useTrackModalContext } from "../shared/track-modal-view/track-modal-context.tsx";
import { TrackWithoutId } from "../../types";
import { useAddTrackToCell } from "./use-add-track-to-cell.tsx";
import {TrackModalView} from "../shared/track-modal-view";
import {TrackForm} from "../shared/track-form/track-form.tsx";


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
            />
        </TrackModalView>
    );
}
