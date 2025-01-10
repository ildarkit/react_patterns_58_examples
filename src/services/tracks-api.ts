import {ITrackApi} from "../hooks/tracks-api-context.tsx";
import {Track, TrackWithoutId} from "../types";
import {nanoid} from "nanoid";


export const tracksApi: ITrackApi = {
    fetchTracks: async () => {
        const response = await fetch("http://localhost:3000/tracks");
        return await response.json();
    },
    deleteTrack: async (trackId: string) => {
        const response = await fetch(`http://localhost:3000/tracks/${trackId}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            throw new Error("Failed to delete track");
        }

        return await response.json();
    },
    updateTrack: async (track: Track) => {
        const response = await fetch(`http://localhost:3000/tracks/${track.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(track),
        });

        if (!response.ok) {
            throw new Error("Failed to update track");
        }

        return await response.json();
    },
    createTrack: async (track: TrackWithoutId) => {
        const response = await fetch(`http://localhost:3000/tracks`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(track),
        });

        if (!response.ok) {
            throw new Error("Failed to create track");
        }

        return await response.json();
    },
};

const generateTrack = (count: number) => {
    const tracks: Track[] = [];

    for (let i = 0; i < count; i++) {
        tracks.push({
            id: nanoid(),
            name: `Track ${i+1} work`,
            task: "Dev",
            hours: 4,
            date: new Date().toISOString().split("T")[0],
        });
    }

    return tracks;
}

export const mockTracksApi: ITrackApi = {
    fetchTracks: () => Promise.resolve(generateTrack(5)),
    deleteTrack: () => Promise.resolve(),
    updateTrack: () => Promise.resolve(),
    createTrack: () => Promise.resolve(),
};