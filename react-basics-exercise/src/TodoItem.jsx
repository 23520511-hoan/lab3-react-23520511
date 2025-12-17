import PropTypes from 'prop-types';

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li style={{ 
      display: 'flex', 
      alignItems: 'center', 
      marginBottom: '8px',
      // Nếu todo.completed là true thì gạch ngang chữ
      textDecoration: todo.completed ? 'line-through' : 'none' 
    }}>
      {/* Checkbox để đánh dấu hoàn thành */}
      <input 
        type="checkbox" 
        checked={todo.completed} 
        onChange={() => toggleTodo(todo.id)} // Gọi hàm toggle từ cha
        style={{ marginRight: '10px' }}
      />
      
      {/* Nội dung công việc */}
      <span style={{ flexGrow: 1 }}>{todo.text}</span>
      
      {/* Nút xóa */}
      <button 
        onClick={() => deleteTodo(todo.id)} // Gọi hàm delete từ cha
        style={{ marginLeft: '10px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
      >
        Delete
      </button>
    </li>
  );
}

// Kiểm tra kiểu dữ liệu (tốt cho debug)
TodoItem.propTypes = {
  todo: PropTypes.object.isRequired,
  toggleTodo: PropTypes.func.isRequired,
  deleteTodo: PropTypes.func.isRequired,
};

export default TodoItem;