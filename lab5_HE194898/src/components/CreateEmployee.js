import React, { useState, useContext } from "react";
import { Container, Card, Form, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/ContextProvider";

const CreateEmployee = () => {
  const { employees, departments, fetchData } = useContext(AppContext);
  const navigate = useNavigate();

  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [empSalary, setEmpSalary] = useState("");
  const [empGender, setEmpGender] = useState("Male");
  const [empBirthdate, setEmpBirthdate] = useState("");
  const [depId, setDepId] = useState("");

  // State lưu thông báo lỗi từng trường
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!lastName || lastName.trim() === "") {
      newErrors.lastName = "Last Name is required and cannot be whitespace only.";
    }

    if (!firstName || firstName.trim() === "") {
      newErrors.firstName = "First Name is required and cannot be whitespace only.";
    }

    if (!empSalary || Number(empSalary) <= 0) {
      newErrors.empSalary = "Salary is required and must be a positive number greater than 0.";
    }

    if (!depId) {
      newErrors.depId = "Please select a department.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Tạo ID tiếp theo dạng chuỗi ("7", "8",...) cho đồng bộ với database.json
    const maxId = employees.reduce((max, emp) => {
      const numId = Number(emp.id);
      return !isNaN(numId) && numId > max ? numId : max;
    }, 0);

    const newEmployee = {
      id: String(maxId + 1),
      empName: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      },
      empSalary: Number(empSalary),
      empGender,
      empBirthdate: empBirthdate || "2000-01-01",
      depId: Number(depId),
      supervisorId: null,
      dependents: [],
    };

    try {
      await axios.post("http://localhost:9999/employees", newEmployee);
      await fetchData(); // Cập nhật lại dữ liệu trong Context
      alert("Create new employee successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error creating employee:", error);
      alert("Failed to create employee!");
    }
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow-sm">
            <Card.Body>
              <h4 className="text-center mb-4">Create New Employee</h4>
              <Form onSubmit={handleSubmit} noValidate>
                {/* Last Name */}
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Last Name (Họ)</Form.Label>
                  <Form.Control
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                  {errors.lastName && (
                    <div className="text-danger small mt-1">{errors.lastName}</div>
                  )}
                </Form.Group>

                {/* First Name */}
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">First Name (Tên)</Form.Label>
                  <Form.Control
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                  {errors.firstName && (
                    <div className="text-danger small mt-1">{errors.firstName}</div>
                  )}
                </Form.Group>

                {/* Salary */}
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Salary (Mức lương)</Form.Label>
                  <Form.Control
                    type="number"
                    value={empSalary}
                    onChange={(e) => setEmpSalary(e.target.value)}
                  />
                  {errors.empSalary && (
                    <div className="text-danger small mt-1">{errors.empSalary}</div>
                  )}
                </Form.Group>

                {/* Gender */}
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Gender (Giới tính)</Form.Label>
                  <Form.Select
                    value={empGender}
                    onChange={(e) => setEmpGender(e.target.value)}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </Form.Select>
                </Form.Group>

                {/* Birthdate */}
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Birthdate</Form.Label>
                  <Form.Control
                    type="date"
                    value={empBirthdate}
                    onChange={(e) => setEmpBirthdate(e.target.value)}
                  />
                </Form.Group>

                {/* Department */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Department (Phòng ban)</Form.Label>
                  <Form.Select
                    value={depId}
                    onChange={(e) => setDepId(e.target.value)}
                  >
                    <option value="">-- Select Department --</option>
                    {departments.map((dep) => (
                      <option key={dep.id} value={dep.id}>
                        {dep.depName}
                      </option>
                    ))}
                  </Form.Select>
                  {errors.depId && (
                    <div className="text-danger small mt-1">{errors.depId}</div>
                  )}
                </Form.Group>

                {/* Buttons Save & Cancel */}
                <div className="d-flex justify-content-center gap-2">
                  <Button variant="success" type="submit" className="px-4">
                    Save
                  </Button>
                  <Button
                    variant="secondary"
                    type="button"
                    className="px-4"
                    onClick={() => navigate("/")}
                  >
                    Cancel
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CreateEmployee;