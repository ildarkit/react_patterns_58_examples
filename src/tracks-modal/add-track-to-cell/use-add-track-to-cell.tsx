import { SelectedCellType, TrackWithoutId } from "../../types";
import { useFormData } from "../shared/use-form-data.tsx";
import { useEffect } from "react";


export function useAddTrackToCell({
    selectedCell,
    createTrack,
    onSubmit,
}: {
    selectedCell: SelectedCellType | null;
    createTrack: (track: TrackWithoutId) => Promise<void>;
    onSubmit?: () => void;
}) {
    const { formData, setFormData, handleInputChange, resetFormData } = useFormData();

    useEffect(() => {
        if (selectedCell) {
            setFormData({
                name: "",
                task: selectedCell.task,
                date: `${selectedCell.selectedYear}-${String(selectedCell.selectedMonth + 1).padStart(2, '0')}-${String(selectedCell.day).padStart(2, '0')}`,
                hours: 0,
            });
        } else {
            resetFormData();
        }
    }, [selectedCell]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        createTrack({
            task: formData.task,
            name: formData.name,
            hours: formData.hours,
            date: formData.date,
        }).finally(() => {
            resetFormData();
            onSubmit?.();
        });
    };

    return {
        formData,
        handleInputChange,
        handleSubmit,
    };
}