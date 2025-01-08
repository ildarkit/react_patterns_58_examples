import { trackModalContext } from "./track-modal-view/track-modal-context.tsx";
import { useTrackModal } from "./use-track-modal.tsx";


export function TrackModalProvider({
    children
}: {
    children: React.ReactNode
}) {
    const trackModal = useTrackModal();
    return (
        <trackModalContext.Provider value={trackModal}>
            {children}
        </trackModalContext.Provider>
    );
}