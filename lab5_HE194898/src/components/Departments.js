import React, { useContext } from "react";
import { Card, Form } from "react-bootstrap";
import { AppContext } from "../context/ContextProvider";

const Departments = () => {
  const { departments, selectedDepts, handleToggleDepartment } = useContext(AppContext);

  return (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-dark text-white fw-semibold py-2 px-3">
        Departments Filter
      </Card.Header>
      <Card.Body className="bg-light px-3 py-3">
        <Form>
          {departments.map((dep) => (
            <Form.Check
              key={dep.id}
              type="checkbox"
              id={`dept-${dep.id}`}
              label={dep.depName}
              className="mb-2 text-secondary"
              checked={selectedDepts.includes(Number(dep.id))}
              onChange={() => handleToggleDepartment(dep.id)}
            />
          ))}
        </Form>
      </Card.Body>
    </Card>
  );
};

export default Departments;