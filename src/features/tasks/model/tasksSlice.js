import {
  createAsyncThunk,
  createSlice,
  isAnyOf,
  isFulfilled,
  isPending,
  isRejected,
} from '@reduxjs/toolkit';
import { tasksApi } from '../api/tasksApi';

// ---------- Async actions (thunks) ----------

export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  () => tasksApi.getAll(),
  {
    // Do not start a second request while one is already running.
    condition: (_arg, { getState }) => getState().tasks.status !== 'loading',
  },
);

export const createTask = createAsyncThunk('tasks/createTask', ({ title, description, priority }) =>
  tasksApi.create({
    title,
    description,
    priority,
    status: 'todo',
    createdAt: new Date().toISOString(),
  }),
);

export const updateTask = createAsyncThunk('tasks/updateTask', ({ id, changes }) =>
  tasksApi.update(id, changes),
);

// Receives the whole task and returns it, so listeners know which task was deleted.
export const deleteTask = createAsyncThunk('tasks/deleteTask', async (task) => {
  await tasksApi.remove(task.id);
  return task;
});

// Matchers for "any write operation started / finished".
const writeStarted = isPending(createTask, updateTask, deleteTask);
const writeFinished = isAnyOf(
  isFulfilled(createTask, updateTask, deleteTask),
  isRejected(createTask, updateTask, deleteTask),
);

// ---------- Slice ----------

const initialState = {
  items: [],
  status: 'idle', // loading the list: idle | loading | succeeded | failed
  error: null,
  isSaving: false, // true while create / update / delete is running
  filter: 'all', // all | todo | in_progress | done
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    filterChanged(state, action) {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Load the list: loading -> success / error
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      // Create / update / delete: change only what the server confirmed
      .addCase(createTask.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload.id);
      })

      // One "isSaving" flag for all three write operations
      .addMatcher(writeStarted, (state) => {
        state.isSaving = true;
      })
      .addMatcher(writeFinished, (state) => {
        state.isSaving = false;
      });
  },
});

export const { filterChanged } = tasksSlice.actions;
export const tasksReducer = tasksSlice.reducer;
