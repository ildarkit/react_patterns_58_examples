import { TrackModalView } from "./components";
import { useTrackModalContext } from "./components/track-modal-view/track-modal-context.tsx";
import { useTrackForm } from "./hooks/use-track-form.tsx";
import { TrackForm } from "./components";
import { Track, TrackWithoutId, } from "../types";


type TrackModalPropsType = {
    selectedMonth: number;
    selectedYear: number;
    createTrack: (track: TrackWithoutId) => void;
    updateTrack: (track: Track) => void;
};

export function TrackModal(props: TrackModalPropsType) {
    const { updateTrack, createTrack, selectedMonth, selectedYear, } = props;

    const { selectedTrack, closeModal, isOpenModal, selectedCell, } = useTrackModalContext();

    const {
        formData,
        handleSubmit,
        handleInputChange,
        isEdit,
    } = useTrackForm({ selectedCell, selectedTrack, updateTrack, createTrack, selectedMonth, selectedYear });

    if (!isOpenModal) return null;

    return (
        <TrackModalView
            isEdit={isEdit}
            closeModal={closeModal}
        >
            <TrackForm
                formData={formData}
                onSubmit={handleSubmit}
                onInputChange={handleInputChange}
                isEdit={isEdit}
                onCancel={closeModal}
            />
        </TrackModalView>
    );
}