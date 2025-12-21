import React, { useState } from "react";
import styled from "styled-components";

const List = styled.ul`
  list-style: none;
  padding: 0;
`;

const ListItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f3f3f3;
  padding: 8px 12px;
  margin-bottom: 8px;
  border-radius: 8px;
`;

const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const DeleteButton = styled.button`
  background-color: #ff5c5c;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background-color: #d94444;
  }
`;

const TodoText = styled.span`
  text-decoration: ${({ completed }) => (completed ? "line-through" : "none")};
  color: ${({ completed }) => (completed ? "#999" : "#000")};
`;

export const TodosList = ({ todos, onDelete }) => {
  const [completedIds, setCompletedIds] = useState([]);

  const handleToggle = (id) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((cid) => cid !== id) : [...prev, id]
    );
  };

  return (
    <List>
      {todos.map(({ id, text }) => {
        const completed = completedIds.includes(id);
        return (
          <ListItem key={id}>
            <Label>
              <input
                type="checkbox"
                checked={completed}
                onChange={() => handleToggle(id)}
              />
              <TodoText completed={completed}>{text}</TodoText>
            </Label>
            <DeleteButton onClick={() => onDelete(id)}>Delete</DeleteButton>
          </ListItem>
        );
      })}
    </List>
  );
};
