import { useMemo } from "react";
import { Track } from "../types";


export function useTasks({ tracks }: { tracks: Track[] }) {
    const uniqueTasks = useMemo(() => {
        return Array.from(tracks.map((track) => track.task));
    }, [tracks]);

    return {
        uniqueTasks,
    };
}