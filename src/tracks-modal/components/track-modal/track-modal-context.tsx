import { createContext } from "react";
import { useTrackModal } from "../../hooks";

type TrackModalContextType = ReturnType<typeof useTrackModal>;

export const trackModalContext = createContext<TrackModalContextType | null>(null);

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