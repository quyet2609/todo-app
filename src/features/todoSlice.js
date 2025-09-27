import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  todos: [], // Format: { id, title, content, status, createdAt, updatedAt, userId }
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const { title, content, userId } = action.payload;
      const newTodo = {
        id: Date.now().toString(),
        title,
        content,
        status: 'not done',
        userId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.todos.push(newTodo);
    },
    updateTodo: (state, action) => {
      const { id, title, content, userId } = action.payload;
      const todo = state.todos.find(todo => todo.id === id && todo.userId === userId);
      if (todo) {
        todo.title = title;
        todo.content = content;
        todo.updatedAt = new Date().toISOString();
      }
    },
    toggleTodoStatus: (state, action) => {
      const { id, userId } = action.payload;
      const todo = state.todos.find(todo => todo.id === id && todo.userId === userId);
      if (todo) {
        todo.status = todo.status === 'done' ? 'not done' : 'done';
        todo.updatedAt = new Date().toISOString();
      }
    },
    deleteTodo: (state, action) => {
      const { id, userId } = action.payload;
      state.todos = state.todos.filter(todo => !(todo.id === id && todo.userId === userId));
    },
  },
});

export const { addTodo, updateTodo, toggleTodoStatus, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
