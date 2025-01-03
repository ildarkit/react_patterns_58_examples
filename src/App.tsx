import styles from "./App.module.css";
import {
  useTableComputing,
  useTasks,
  useTrackForm,
  useTrackModal,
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


const App = () => {
  const { tracks, deleteTrack, createTrack, updateTrack, } = useTracks();
  const { filteredTracks, visibleDays, filters, setFilters } = useTracksFilter({ tracks });

  const { selectedMonth, selectedYear } = filters;

  const { uniqueTasks } = useTasks({ tracks: filteredTracks });
  const { getDayTotal, getTaskTotal, getTotal, getDayTracks, } = useTableComputing({ tracks: filteredTracks });

  const {
    selectedTrack,
    selectedCell,
    trackClick,
    cellClick,
    closeModal,
    isOpenModal,
    createClick,
  } = useTrackModal();

  const {
    formData,
    handleInputChange,
    handleSubmit,
  } = useTrackForm({ selectedMonth, selectedYear, createTrack, updateTrack, selectedCell, selectedTrack });

  return (
    <div className={styles.container}>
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

      {isOpenModal && (
          <div className={styles.modalOverlay} onClick={() => closeModal()}>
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
                  onClick={() => closeModal()}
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
