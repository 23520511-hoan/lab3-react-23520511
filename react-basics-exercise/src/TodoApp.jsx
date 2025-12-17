import { useState } from 'react';
import TodoForm from './TodoForm';
import TodoList from './TodoList';

function TodoApp() {
  // 1. Khởi tạo State: Danh sách công việc mẫu
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React Basics', completed: true },
    { id: 2, text: 'Build a To-Do App', completed: false },
  ]);

  // 2. Hàm Thêm công việc (được gọi từ TodoForm)
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Dùng thời gian hiện tại làm ID duy nhất
      text: text,
      completed: false,
    };
    // Tạo mảng mới bằng cách copy mảng cũ (...todos) và thêm cái mới vào cuối
    setTodos([...todos, newTodo]);
  };

  // 3. Hàm Toggle trạng thái (được gọi từ TodoItem -> TodoList -> đây)
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // 4. Hàm Xóa công việc
  const deleteTodo = (id) => {
    // Giữ lại những việc có ID KHÁC với ID cần xóa
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center' }}>My To-Do List</h1>
      
      {/* Truyền hàm thêm xuống Form */}
      <TodoForm addTodo={addTodo} />
      
      {/* Truyền dữ liệu và hàm xử lý xuống List */}
      <TodoList 
        todos={todos} 
        toggleTodo={toggleTodo} 
        deleteTodo={deleteTodo} 
      />
    </div>
  );
}

export default TodoApp;