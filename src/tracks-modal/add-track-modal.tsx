import { TrackModalView } from "./components";
import { useTrackModalContext } from "./components/track-modal-view/track-modal-context.tsx";
import { TrackForm } from "./components";
import { TrackWithoutId } from "../types";
import { useAddTrackForm } from "./hooks/use-add-track-form.tsx";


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
