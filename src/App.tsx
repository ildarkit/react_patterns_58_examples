import styles from "./App.module.css";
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
} from "./components";
import { TrackModal } from "./tracks-modal/components";
import { useTracksModalOpen } from "./tracks-modal/hooks";
import {TrackModalProvider} from "./tracks-modal/components/track-modal/track-modal-context.tsx";


const AppContent = () => {
  const { tracks, deleteTrack, updateTrack, createTrack } = useTracks();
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
                  <button className={styles.button} onClick={() => createClick()}>
                      Add Track
                  </button>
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
                                  onCellClick={cellClick}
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

          <TrackModal
              updateTrack={updateTrack}
              createTrack={createTrack}
              selectedYear={filters.selectedYear}
              selectedMonth={filters.selectedMonth}
          />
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
