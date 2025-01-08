import { useState } from "react";
import { SelectedCellType, Track, } from "../../types";


export function useTrackModal() {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [selectedCell, setSelectedCell] = useState<SelectedCellType | null>(null);
    const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

    const cellClick = (selectedCell: SelectedCellType) => {
        setSelectedCell(selectedCell);
        setSelectedTrack(null);
        setIsOpen(false);
    };

    const trackClick = (track: Track) => {
        setSelectedCell(null);
        setSelectedTrack(track);
        setIsOpen(true);
    };

    const isOpenModal = isOpen || selectedCell !== null || selectedTrack !== null;

    const createClick = () => {
        setSelectedCell(null);
        setSelectedTrack(null);
        setIsOpen(true);
    };

    const closeModal = () => {
        setSelectedCell(null);
        setSelectedTrack(null);
        setIsOpen(false);
    };

    return {
        isOpenModal,
        selectedTrack,
        selectedCell,
        createClick,
        cellClick,
        trackClick,
        closeModal,
    };
}