function Panel({ title, children, isActive, onShow }) {
    return (
      <section className="panel" style={{ border: '1px solid gray', margin: '5px', padding: '5px' }}>
        <h3>{title}</h3>
        {isActive ? (
          <p>{children}</p>
        ) : (
          // Khi click, gọi hàm onShow do cha truyền xuống
          <button onClick={onShow}>Show</button>
        )}
      </section>
    );
  }
  export default Panel;