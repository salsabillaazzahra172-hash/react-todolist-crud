import React from 'react';
import { Button, Card } from 'react-bootstrap';

const TaskList = ({ tasks, deleteTask, showEditForm }) => {
  return (
    <div>
      {tasks.map((task, index) => (
        <Card className="mb-3 bg-light shadow-sm border-0 rounded-4" key={index}>
          <Card.Body className="d-flex justify-content-between align-items-center">
            <div>
              <strong>Task:</strong> {task.name} <br />
              <strong>Priority:</strong> {task.priority} <br />
              <strong>Status:</strong> {task.status}
            </div>
            <div>
              <Button
                className="btn-outline-purple-gradient me-2"
                onClick={() => showEditForm(task)}
              >
                Edit
              </Button>
              <Button
                className="btn-purple-gradient"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </Button>
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default TaskList;
