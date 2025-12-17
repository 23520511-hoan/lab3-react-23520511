function Card({ children, title }) {
    return (
      <div className="card" style={{ border: '2px solid blue', padding: '10px', margin: '10px' }}>
        <h3>{title}</h3>
        <hr />
        {children} {/* Nơi nội dung con sẽ hiển thị */}
      </div>
    );
  }
  export default Card;