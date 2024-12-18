import { trackModalContext } from "./track-modal-context";
import { TrackModalProvider as TrackModalProviderGlobal } from "@/interfaces/tracks-modal.context";
import { useTrackModal } from "./use-track-modal";

export function TrackModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const trackModal = useTrackModal();
  return (
    <TrackModalProviderGlobal tracksModal={trackModal}>
      <trackModalContext.Provider value={trackModal}>
        {children}
      </trackModalContext.Provider>
    </TrackModalProviderGlobal>
  );
}
