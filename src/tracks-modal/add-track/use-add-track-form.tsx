import { TrackWithoutId } from "../../types";
import { useFormData } from "../shared/use-form-data.tsx";


export function useAddTrackForm({
    createTrack,
    onSubmit,
}: {
    createTrack: (track: TrackWithoutId) => Promise<void>;
    onSubmit?: () => void;
}) {
    const { formData, handleInputChange, resetFormData } = useFormData();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        await createTrack({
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