import { createContext, useContext, ReactNode, } from "react";
import { Track, TrackWithoutId, } from "../types";


export interface ITrackApi {
    fetchTracks(): Promise<Track[]>;
    deleteTrack(trackId: string): Promise<void>;
    createTrack(track: TrackWithoutId): Promise<void>;
    updateTrack(track: Track): Promise<void>;
}

export const tracksApiContext = createContext<ITrackApi | null>(null);

export function useTracksApi() {
    const api = useContext(tracksApiContext);

    if (!api) {
        throw new Error("useTracksApi must be used within the context");
    }

    return api;
}

export function TracksApiProvider({ children, value }: { children: ReactNode, value: ITrackApi }) {
    return (
        <tracksApiContext.Provider value={value}>
            {children}
        </tracksApiContext.Provider>
    );
}