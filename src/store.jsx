import {
    createSlice,
    configureStore,
    createAsyncThunk,
} from "@reduxjs/toolkit";
import { getPosts } from "./api/posts";

const key = "To-Do";

const initialState = {
    tasks: JSON.parse(localStorage.getItem(key)) || [],
    isBusy: false,
    error: null,
};

export const fetchTasksFromAPI = createAsyncThunk(
    "task/fetchTask",
    async (_, { rejectWithValue }) => {
        try {
            const res = await getPosts();
            return res.data.map((curTask) => curTask.title);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

const taskSlice = createSlice({
    name: "task",
    initialState,

    reducers: {
        addTask(state, action) {
            state.tasks.push(action.payload);
        },
        deleteTask(state, action) {
            state.tasks = state.tasks.filter(
                (curTask, index) => index !== action.payload,
            );
        },
        clearAllTasks(state) {
            state.tasks = [];
        },
    },

    extraReducers: (builder) =>
        builder
            .addCase(fetchTasksFromAPI.pending, (state) => {
                state.isBusy = true;
                state.error = null;
            })
            .addCase(fetchTasksFromAPI.fulfilled, (state, action) => {
                state.isBusy = false;
                state.tasks = [...state.tasks, ...action.payload];
            })
            .addCase(fetchTasksFromAPI.rejected, (state, action) => {
                state.isBusy = false;
                state.error = action.payload || action.error.message;
            }),
});

// console.log(taskSlice);

export const { addTask, deleteTask, clearAllTasks } = taskSlice.actions;

export const store = configureStore({
    reducer: {
        taskReducer: taskSlice.reducer,
    },
});
