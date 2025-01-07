import {createContext, useContext} from "react";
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

export const useTrackModalContext = () => {
    const context = useContext(trackModalContext);

    if (!context) {
        throw new Error("useTrackModal must be used within the trackModalProvider");
    }

    return context;
}