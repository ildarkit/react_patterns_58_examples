import { useEffect, useState } from "react";
import { nanoid } from "nanoid";
import { Track, TrackWithoutId } from "../types";
import {useTracksApi} from "./tracks-api-context.tsx";


export function useTracks() {
    const api = useTracksApi();

    const [tracks, setTracks] = useState<Track[]>([]);

    useEffect(() => {
        fetchTracks();
    }, []);

    const fetchTracks = async () => {
        const data = await api.fetchTracks();
        setTracks(data);
    };

    const deleteTrack = async (trackId: string) => {
        if (!window.confirm('Are you sure you want to delete this track?')) {
            return;
        }

        await api.deleteTrack(trackId);
        await fetchTracks();
    };

    const updateTrack = async (track: Track) => {
        await api.updateTrack(track);
        await fetchTracks();
    }

    const createTrack = async (track: TrackWithoutId) => {
        const newTrack = {...track, trackId: nanoid()};
        await api.createTrack(newTrack);
        await fetchTracks();
    }

    return {
        tracks,
        deleteTrack,
        updateTrack,
        createTrack,
    };
}