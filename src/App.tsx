import {
    useTableComputing,
    useTasks,
    useTracks,
    useTracksFilter,
} from "./hooks";
import {
    TrackTable,
    TracksActions,
    TracksCell,
    TracksDayHeadCell,
    TracksSummaryRow,
    TracksTable,
    TracksTaskRow,
    TableLayout,
    TracksFilters,
    ActionButton,
} from "./components";
import { useTracksModalOpen } from "./tracks-modal/hooks";
import { TrackModalProvider } from "./tracks-modal/track-modal-provider.tsx";
import {AddTrackModal} from "./tracks-modal/add-track-modal.tsx";
import {AddTrackToCellModal} from "./tracks-modal/add-track-to-cell-modal.tsx";


const AppContent = () => {
  const { tracks, deleteTrack, createTrack } = useTracks();
  const { filteredTracks, visibleDays, filters, setFilters } = useTracksFilter({ tracks });

  const { uniqueTasks } = useTasks({ tracks: filteredTracks });
  const { getDayTotal, getTaskTotal, getTotal, getDayTracks, } = useTableComputing({ tracks: filteredTracks });

  const { cellClick, trackClick, createClick, } = useTracksModalOpen();

  return (
      <TableLayout>
          <TracksFilters
              {...filters}
              {...setFilters}
              actions={
                  <ActionButton onClick={() => createClick()}>Add track</ActionButton>
              }
          />

          <TracksTable
              tasks={uniqueTasks}
              renderDays={(currentDayRef) => visibleDays.map((day) => (
                  <TracksDayHeadCell
                      key={day}
                      day={day}
                      {...filters}
                      currentDayRef={currentDayRef}
                  />
              ))}
              renderTask={(task) => (
                  <TracksTaskRow
                      getTaskTotal={getTaskTotal}
                      task={task}
                      days={
                          visibleDays.map(day => (
                              <TracksCell
                                  day={day}
                                  task={task}
                                  getDayTracks={getDayTracks}
                                  onCellClick={() => cellClick({
                                      ...filters,
                                      day,
                                      task,
                                  })}
                                  tracks={getDayTracks(day, task).map((track) => (
                                      <TrackTable
                                          key={track.id}
                                          track={track}
                                          actions={
                                              <TracksActions
                                                  track={track}
                                                  onUpdateTrack={trackClick}
                                                  onDeleteTrack={deleteTrack}
                                              />
                                          }
                                      />
                                  ))}
                              />
                          ))
                      }
                  />
              )}
              summary={
                  <TracksSummaryRow
                      getDayTotal={getDayTotal}
                      getMonthTotal={getTotal}
                      visibleDays={visibleDays}
                  />
              }
          />

          <AddTrackModal createTrack={createTrack} />
          <AddTrackToCellModal createTrack={createTrack} />
      </TableLayout>
  );
};

export default function App() {
    return (
        <TrackModalProvider>
            <AppContent/>
        </TrackModalProvider>
    );
};
