import { useTrackModalContext } from "./track-modal-view/track-modal-context.tsx";


export function useTracksModalOpen() {
    const context = useTrackModalContext();

    return {
        cellClick: context.cellClick,
        trackClick: context.trackClick,
        createClick: context.createClick,
    };
}