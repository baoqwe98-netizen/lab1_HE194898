import React, { useContext, useState } from "react";
import { Table, Form, Button, Row, Col, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/ContextProvider";
import Departments from "./Departments";

const EmployeeList = () => {
  const { employees, setEmployees, departments, projects, workons, selectedDepts } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState("");

  // Lấy tên phòng ban từ depId
  const getDepartmentName = (depId) => {
    const dept = departments.find((d) => Number(d.id) === Number(depId));
    return dept ? dept.depName : "Unknown";
  };

  // Hiển thị danh sách dự án nối bằng dấu phẩy
  const getEmployeeProjects = (empId) => {
    const empWorkons = workons.filter((w) => Number(w.empId) === Number(empId));
    if (empWorkons.length === 0) {
      return <span className="text-muted">Has not participated</span>;
    }

    const projectTexts = empWorkons.map((w) => {
      const project = projects.find((p) => Number(p.id) === Number(w.proId));
      const projectName = project ? project.proName : "Unknown Project";
      return `${projectName} (${w.workHours} hours)`;
    });

    return <span>{projectTexts.join(", ")}</span>;
  };

  // Xử lý xóa nhân viên
  const handleDelete = async (id, fullName) => {
    const isConfirmed = window.confirm(
      `Are you sure you want to delete employee "${fullName}"?`
    );
    if (!isConfirmed) return;

    try {
      await axios.delete(`http://localhost:9999/employees/${id}`);
      setEmployees((prev) => prev.filter((emp) => String(emp.id) !== String(id)));
    } catch (error) {
      console.error("Error deleting employee:", error);
      alert("Failed to delete employee!");
    }
  };

  // Lọc và sắp xếp lương giảm dần
  const filteredAndSortedEmployees = employees
    .filter((emp) => {
      if (selectedDepts.length > 0 && !selectedDepts.includes(Number(emp.depId))) {
        return false;
      }
      if (searchTerm.trim() !== "") {
        const keyword = searchTerm.toLowerCase();
        const firstNameMatch = emp.empName.firstName.toLowerCase().includes(keyword);
        const lastNameMatch = emp.empName.lastName.toLowerCase().includes(keyword);
        return firstNameMatch || lastNameMatch;
      }
      return true;
    })
    .sort((a, b) => b.empSalary - a.empSalary);

  return (
    <Row className="mt-4">
      {/* Sidebar bên trái */}
      <Col md={3} lg={2} className="mb-3">
        <Departments />
      </Col>

      {/* Bảng nội dung chính bên phải */}
      <Col md={9} lg={10}>
        <h3 className="mb-3 fw-normal">Employee Directory</h3>

        <Form.Group className="mb-3">
          <Form.Control
            type="text"
            placeholder="Search by Employee Name (e.g. 'An', 'Tran')..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-light"
          />
        </Form.Group>

        <Table hover responsive className="align-middle border-top">
          <thead className="table-dark">
            <tr>
              <th style={{ width: "5%" }}>ID</th>
              <th style={{ width: "13%" }}>Full Name</th>
              <th style={{ width: "13%" }}>Salary</th>
              <th style={{ width: "13%" }}>Department</th>
              <th className="text-center" style={{ width: "10%" }}>
                Dependents
              </th>
              <th style={{ width: "26%" }}>
                Participating Projects (Total Hours)
              </th>
              <th className="text-center" style={{ width: "20%" }}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedEmployees.map((emp) => {
              const fullName = `${emp.empName.lastName} ${emp.empName.firstName}`;
              return (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{fullName}</td>
                  <td>{emp.empSalary.toLocaleString("vi-VN")} VND</td>
                  <td>{getDepartmentName(emp.depId)}</td>
                  <td className="text-center">
                    <Badge bg="secondary" className="px-2 py-1">
                      {emp.dependents ? emp.dependents.length : 0}
                    </Badge>
                  </td>
                  <td>{getEmployeeProjects(emp.id)}</td>
                  <td className="text-center">
                    <div className="d-flex justify-content-center gap-1">
                      {/* Nút Detail chỉ hiển thị giao diện, không có logic chuyển trang */}
                      <Button variant="secondary" size="sm">
                        Detail
                      </Button>
                      <Button
                        as={Link}
                        to={`/employee/edit/${emp.id}`}
                        variant="secondary"
                        size="sm"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleDelete(emp.id, fullName)}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Col>
    </Row>
  );
};

export default EmployeeList;