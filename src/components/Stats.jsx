function Stats({ todos }) {
  const remaining = todos.filter(t => !t.completed).length

  return (
    <div className="stats">
      {remaining} task{remaining !== 1 ? 's' : ''} remaining
    </div>
  )
}

export default Stats

