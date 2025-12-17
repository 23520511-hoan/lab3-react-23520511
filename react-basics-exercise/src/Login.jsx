import { useState } from 'react';

function Login() {
  // Quản lý nhiều input trong 1 object state
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    // Cập nhật state dựa trên name của input
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // Chặn reload trang
    console.log('Form data submitted:', formData);
    alert(JSON.stringify(formData));
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
      <h3>Login Form</h3>
      <div>
        <input
          type="text"
          name="username" // Name phải khớp với key trong state
          value={formData.username}
          onChange={handleChange}
          placeholder="Username"
        />
      </div>
      <div>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
        />
      </div>
      <button type="submit">Sign Up</button>
      
      <p>Live View: {formData.username} - {formData.password}</p>
    </form>
  );
}

export default Login;