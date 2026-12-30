import { createAsyncThunk } from "@reduxjs/toolkit";
import { getPosts } from "../../api/posts";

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
