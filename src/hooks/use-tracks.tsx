import { useEffect, useState } from "react";
import { nanoid } from "nanoid";

export interface Track {
    id: string;
    name: string;
    task: string;
    hours: number;
    date: string;
}

export function useTracks() {
    const [tracks, setTracks] = useState<Track[]>([]);

    useEffect(() => {
        fetchTracks();
    }, []);

    const fetchTracks = async () => {
        try {
            const response = await fetch('http://localhost:3000/tracks');
            const data = await response.json();
            setTracks(data);
        } catch (error) {
            console.error('Error fetching tracks:', error);
        }
    };

    const deleteTrack = async (trackId: string) => {
        if (!window.confirm('Are you sure you want to delete this track?')) {
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/tracks/${trackId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                await fetchTracks();
            } else {
                console.error('Failed to delete track:', await response.text());
            }
        } catch (error) {
            console.error('Error deleting track:', error);
        }
    };

    const updateTrack = async (track: Track) => {
        try {
            const url = `http://localhost:3000/tracks/${track.id}`;

            const response = await fetch(url, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(track),
            });

            if (response.ok) {
                await fetchTracks();
            } else {
                console.error('Failed to save track:', await response.text());
            }
        } catch (error) {
            console.error('Error saving track:', error);
        }
    }

    const createTrack = async (track: Omit<Track, 'id'>) => {
        try {
            const url = `http://localhost:3000/tracks`;

            const body = {
                ...track,
                id: nanoid(),
            };

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body),
            });

            if (response.ok) {
                await fetchTracks();
            } else {
                console.error('Failed to save track:', await response.text());
            }
        } catch (error) {
            console.error('Error saving track:', error);
        }
    };

    return {
        tracks,
        deleteTrack,
        updateTrack,
        createTrack,
    };
}