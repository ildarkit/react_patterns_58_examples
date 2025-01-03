export interface Track {
    id: string;
    name: string;
    task: string;
    hours: number;
    date: string;
}

export type TrackWithoutId = Omit<Track, "id">;

export type SelectedCellType = {
    day: number;
    task: string;
}