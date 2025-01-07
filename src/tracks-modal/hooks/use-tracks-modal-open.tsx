import { useContext } from "react";
import { trackModalContext } from "../components/track-modal/track-modal-context.tsx";

export function useTracksModalOpen() {
    const context = useContext(trackModalContext);

    if (!context) {
        throw new Error("useTracksModalOpen must be used within the context");
    }

    return {
        cellClick: context.cellClick,
        trackClick: context.trackClick,
        createClick: context.createClick,
    };
}