import { useEffect, useState, } from "react";
import { SelectedCellType, Track, TrackWithoutId, } from "../types";


type PropsType = {
    selectedMonth: number;
    selectedYear: number;
    createTrack: (track: TrackWithoutId) => void;
    updateTrack: (track: Track) => void;
};

export function useTrackForm(props: PropsType) {
    const {
        selectedYear,
        selectedMonth,
        createTrack,
        updateTrack,
    } = props;

    const [selectedCell, setSelectedCell] = useState<SelectedCellType | null>(null);
    const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        task: '',
        hours: 0,
        date: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        if (selectedTrack) {
            setFormData({
                task: selectedTrack.task,
                name: selectedTrack.name,
                hours: selectedTrack.hours,
                date: selectedTrack.date,
            });
        } else if (selectedCell) {
            setFormData(prev => ({
                ...prev,
                task: selectedCell.task,
                date: `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-${String(selectedCell.day).padStart(2, '0')}`
            }));
        } else {
            setFormData({
                name: '',
                task: '',
                hours: 0,
                date: new Date().toISOString().split('T')[0]
            });
        }
    }, [selectedCell, selectedMonth, selectedYear, selectedTrack]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'hours' ? parseFloat(value) || 0 : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedCell && selectedTrack) {
            updateTrack({
                ...selectedTrack,
                task: formData.task,
                name: formData.name,
                hours: formData.hours,
                date: formData.date,
            });
        } else {
            createTrack({
                task: formData.task,
                name: formData.name,
                hours: formData.hours,
                date: formData.date,
            });
        }
    };

    return {
        formData,
        selectedTrack,
        handleInputChange,
        handleSubmit,
        setSelectedCell,
        setSelectedTrack,
    };
}