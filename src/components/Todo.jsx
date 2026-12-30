import { useSelector, useDispatch } from "react-redux";
import { MdDeleteForever } from "react-icons/md";
import { useEffect, useState } from "react";
import {
    addTask,
    clearAllTasks,
    deleteTask,
} from "../features/tasks/tasksSlice";
import { fetchTasksFromAPI } from "../features/tasks/tasksAPI";

export const Todo = () => {
    const [userTask, setUserTask] = useState("");
    const { tasks, isBusy, error } = useSelector((state) => state.taskReducer);
    const dispatch = useDispatch();

    const key = "To-Do";

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(tasks));
    }, [tasks]);

    const handleFormSubmit = (event) => {
        event.preventDefault();
        dispatch(addTask(userTask));
        return setUserTask("");
    };

    const handleTaskDelete = (index) => {
        dispatch(deleteTask(index));
    };

    const handleClearAll = () => {
        dispatch(clearAllTasks());
    };

    const handleFetchTasks = () => {
        dispatch(fetchTasksFromAPI());
    };

    return (
        <div className="todo-container">
            <h1>To-Do List</h1>
            <form onSubmit={handleFormSubmit} className="todo-form">
                <input
                    type="text"
                    id="input-box"
                    name="task"
                    placeholder="Add new task"
                    value={userTask}
                    onChange={(event) => setUserTask(event.target.value)}
                />
                <button>Add Task</button>
            </form>

            <button
                onClick={handleFetchTasks}
                className="fetch-btn"
                disabled={isBusy}
            >
                {isBusy ? "Fetching..." : "Fetch Tasks"}
            </button>

            {error && <p className="error">{error}</p>}

            <ul className="todo-list">
                {tasks?.map((curTask, index) => {
                    return (
                        <li key={index}>
                            <p>{curTask}</p>
                            <MdDeleteForever
                                onClick={() => handleTaskDelete(index)}
                                className="delete-icon"
                            />
                        </li>
                    );
                })}
            </ul>
            <button onClick={handleClearAll} className="clear-all-btn">
                Clear All Tasks
            </button>
        </div>
    );
};
