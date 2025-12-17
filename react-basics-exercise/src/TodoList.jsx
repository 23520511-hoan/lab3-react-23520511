import PropTypes from 'prop-types';
import TodoItem from './TodoItem';

function TodoList({ todos, toggleTodo, deleteTodo }) {
  // Nếu chưa có công việc nào
  if (todos.length === 0) {
    return <p style={{ fontStyle: 'italic', color: 'gray' }}>No tasks yet. Add one above!</p>;
  }

  return (
    <ul style={{ listStyleType: 'none', padding: 0 }}>
      {/* Lặp qua mảng todos để vẽ từng TodoItem */}
      {todos.map((todo) => (
        <TodoItem 
          key={todo.id} // Bắt buộc phải có key duy nhất khi dùng map
          todo={todo} 
          toggleTodo={toggleTodo} 
          deleteTodo={deleteTodo} 
        />
      ))}
    </ul>
  );
}

TodoList.propTypes = {
  todos: PropTypes.array.isRequired,
  toggleTodo: PropTypes.func.isRequired,
  deleteTodo: PropTypes.func.isRequired,
};

export default TodoList;