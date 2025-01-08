import { useTrackModalContext } from "../shared/track-modal-view/track-modal-context.tsx";
import { TrackWithoutId } from "../../types";
import { useAddTrackForm } from "./use-add-track-form.tsx";
import { TrackForm } from "../shared/track-form/track-form.tsx";
import { TrackModalView } from "../shared/track-modal-view";


export function AddTrackModal({
    createTrack,
}: {
    createTrack: (track: TrackWithoutId) => Promise<void>;
}) {

    const { closeModal, isOpenModal, } = useTrackModalContext();

    const { formData, handleSubmit, handleInputChange, } = useAddTrackForm({
        createTrack,
        onSubmit: closeModal,
    });

    if (!isOpenModal) return null;

    return (
        <TrackModalView
            title="Add track"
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
