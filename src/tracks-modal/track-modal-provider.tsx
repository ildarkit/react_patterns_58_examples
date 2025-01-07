import { useTrackModal } from "./hooks";
import { trackModalContext } from "./components/track-modal-view/track-modal-context.tsx";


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