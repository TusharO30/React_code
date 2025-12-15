import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todoItems: JSON.parse(localStorage.getItem("todolist"))[{ id: 1, text: "Item1" }]
};

export const todoSlice = createSlice({
  name: "todoList",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodoItem = {
        id: nanoid(),
        text: action.payload
      };
      state.todoItems.push(newTodoItem);
      localStorage.setItem("todolist",JSON.stringify(state.todoitem))
    },

    deleteTodo: (state, action) => {
      state.todoItems = state.todoItems.filter(
        (item) => item.id !== action.payload
      );
    localStorage.setItem("todolist",JSON.stringify(state.todoitem))
    }
  }
});

export const { addTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
