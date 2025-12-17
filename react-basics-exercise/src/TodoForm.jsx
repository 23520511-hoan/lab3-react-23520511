import { useState } from 'react';
import PropTypes from 'prop-types';

function TodoForm({ addTodo }) {
  // State cục bộ để lưu chữ người dùng đang gõ
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault(); // Ngăn trình duyệt load lại trang
    
    // Nếu ô nhập trống thì không làm gì cả
    if (!inputValue.trim()) return;

    // Gọi hàm addTodo được truyền từ cha xuống
    addTodo(inputValue);

    // Xóa trắng ô input sau khi thêm xong
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)} // Cập nhật state khi gõ
        placeholder="Add a new task..."
        style={{ padding: '8px', width: '70%', marginRight: '5px' }}
      />
      <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Add
      </button>
    </form>
  );
}

TodoForm.propTypes = {
  addTodo: PropTypes.func.isRequired,
};

export default TodoForm;