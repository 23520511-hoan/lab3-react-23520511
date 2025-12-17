// src/App.jsx
import UserProfile from './UserProfile';
import Counter from './Counter'; // Import Counter từ file Counter.jsx
import Login from './Login';     // Import Login từ file Login.jsx
import './App.css'; // File CSS mặc định của Vite (nếu có)
import TodoApp from './TodoApp';
function App() {
  // Tạo dữ liệu mẫu cho UserProfile
  const user1 = {
    name: 'Lananhh',
    email: 'lananhh@example.com',
    avatarUrl: 'https://i.postimg.cc/3dqBzNVM/b7381f69-68d0-4f66-91a4-a426f8ec3069.jpg',
    imageSize: 200,
  };

  const user2 = {
    name: 'Lanacute',
    email: 'lanacute@test.com',
    avatarUrl: 'https://i.postimg.cc/QFsL96Nq/5e27e5ae-0029-41e3-a607-30a086863898.jpg',
    imageSize: 200,
  };

  return (
    <>
      <h1>Lab 3 Demo</h1>
      {/* Render UserProfile với props */}
      <UserProfile userData={user1} theme="light" />
      <hr />
      <UserProfile userData={user2} theme="dark" />
      
      {/* Phần test các component mới */}
      <h1>Test Components</h1>
      <Counter />  {/* Render Counter để test state */}
      <Login />    {/* Render Login để test form */}
      <TodoApp />
    </>
  );
}

export default App;