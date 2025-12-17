import { useState } from 'react';
import Panel from './Panel';

function Accordion() {
  // State nằm ở cha: lưu index của panel đang mở
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <h2>Accordion Example (Lifting State Up)</h2>
      
      <Panel
        title="Panel 1"
        isActive={activeIndex === 0} // Kiểm tra xem có phải mình đang active không
        onShow={() => setActiveIndex(0)} // Hàm để set mình thành active
      >
        Nội dung của Panel 1: React rất thú vị.
      </Panel>

      <Panel
        title="Panel 2"
        isActive={activeIndex === 1}
        onShow={() => setActiveIndex(1)}
      >
        Nội dung của Panel 2: Vite giúp build app cực nhanh.
      </Panel>
    </div>
  );
}
export default Accordion;