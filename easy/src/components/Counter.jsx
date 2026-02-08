// component takes count and 2 event handler functions
const Counter = ({ count, onIncrement, onDecrement }) => {
  return (
    <div className="card">
      <button onClick={onDecrement}>
        Decrement
      </button>
      <button onClick={onIncrement}>
        Increment
      </button>
      <p>Count: {count}</p>
    </div>
  )
}

export default Counter