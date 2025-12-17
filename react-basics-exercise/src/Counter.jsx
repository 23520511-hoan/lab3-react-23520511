import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0); // Khởi tạo state là 0

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <h3>Counter Component</h3>
      <p>Current Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;