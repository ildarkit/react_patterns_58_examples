import styles from "./App.module.css";
import {
  useTableComputing,
  useTasks, useTrackForm,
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
  TracksFilters,
} from "./components";
import { Track } from "./types";


const App = () => {
  const { tracks, deleteTrack, createTrack, updateTrack, } = useTracks();
  const { filteredTracks, visibleDays, filters, setFilters } = useTracksFilter({ tracks });

  const { selectedMonth, selectedYear } = filters;

  const { uniqueTasks } = useTasks({ tracks: filteredTracks });
  const { getDayTotal, getTaskTotal, getTotal, getDayTracks, } = useTableComputing({ tracks: filteredTracks });

  const {
    formData,
    selectedTrack,
    handleInputChange,
    handleSubmit,
    setSelectedCell,
    setSelectedTrack,
  } = useTrackForm({ selectedMonth, selectedYear, createTrack, updateTrack });

  const handleCellClick = (day: number, task: string) => {
    setSelectedCell({ day, task });
    setIsModalOpen(true);
  };

  const handleUpdateTrack = (track: Track) => {
    setSelectedTrack(track);
    setIsModalOpen(true);
  };

  return (
    <div className={styles.container}>
      <TracksFilters
          {...filters}
          {...setFilters}
          actions={
            <button className={styles.button} onClick={() => setIsModalOpen(true)}>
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
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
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
                  handleCellClick={handleCellClick}
                  tracks={getDayTracks(day, task).map((track) => (
                    <TrackTable
                      key={track.id}
                      track={track}
                      actions={
                        <TracksActions
                          track={track}
                          onUpdateTrack={handleUpdateTrack}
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

      {isModalOpen && (
          <div className={styles.modalOverlay} onClick={() => {
            setIsModalOpen(false);
            setSelectedTrack(null);
          }}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
              <h2>{selectedTrack ? 'Edit Track' : 'Add Track'}</h2>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="task">Task:</label>
                <input
                  type="text"
                  id="task"
                  name="task"
                  value={formData.task}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="hours">Hours:</label>
                <input
                  type="number"
                  id="hours"
                  name="hours"
                  value={formData.hours}
                  onChange={handleInputChange}
                  min="0"
                  step="0.5"
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="date">Date:</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.buttonGroup}>
                <button type="submit" className={styles.button}>
                  {selectedTrack ? 'Update' : 'Add'} Track
                </button>
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => {
                    setIsModalOpen(false);
                    setSelectedTrack(null);
                  }}
                  style={{ backgroundColor: '#6c757d' }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
