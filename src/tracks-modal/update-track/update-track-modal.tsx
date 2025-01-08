import { useTrackModalContext } from "../shared/track-modal-view/track-modal-context.tsx";
import { Track } from "../../types";
import { TrackModalView, TrackForm, useUpdateTrackForm } from "../../tracks-modal";


export function UpdateTrackModal({
    updateTrack,
}: {
    updateTrack: (track: Track) => Promise<void>;
}) {
    const { selectedTrack, closeModal, isOpenModal, } = useTrackModalContext();

    const {
        formData,
        handleSubmit,
        handleInputChange,
    } = useUpdateTrackForm({ selectedTrack, updateTrack, onSubmit: closeModal,});

    if (!isOpenModal) return null;

    return (
        <TrackModalView
            title="Update track"
            closeModal={closeModal}
        >
            <TrackForm
                formData={formData}
                onSubmit={handleSubmit}
                onInputChange={handleInputChange}
                onCancel={closeModal}
            />
        </TrackModalView>
    );
}