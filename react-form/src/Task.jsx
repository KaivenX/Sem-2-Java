const Task = ({ task, isDone }) => {
  console.log(task);
  return (
    <div className="d-flex align-items-center my-2">
      <input type="checkbox" className="me-3" checked={isDone} readOnly />
      <span className={isDone ? "text-decoration-line-through" : ""}>
        {task}
      </span>
    </div>
  );
};

export default Task;
