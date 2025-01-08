import { Track } from "../../types";
import { useFormData } from "../shared/use-form-data.tsx";
import { useEffect } from "react";


export function useUpdateTrackForm({
    selectedTrack,
    updateTrack,
    onSubmit,
}: {
    selectedTrack: Track | null;
    updateTrack: (track: Track) => Promise<void>;
    onSubmit: () => void;
}) {
    const { formData, handleInputChange, setFormData, resetFormData } = useFormData();

    useEffect(() => {
        if (selectedTrack) {
            setFormData({
                task: selectedTrack.task,
                name: selectedTrack.name,
                hours: selectedTrack.hours,
                date: selectedTrack.date,
            });
        } else {
            resetFormData();
        }
    }, [selectedTrack]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedTrack) {
            await updateTrack({
                ...selectedTrack,
                task: formData.task,
                name: formData.name,
                hours: formData.hours,
                date: formData.date,
            }).finally(() => {
                resetFormData();
                onSubmit?.();
            });
        }
    };

    return {
        formData,
        handleInputChange,
        handleSubmit,
    };
}