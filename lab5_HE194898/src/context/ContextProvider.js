import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext();

export const ContextProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);
  
  // Lưu danh sách depId đang được tích chọn ở Sidebar
  const [selectedDepts, setSelectedDepts] = useState([]);

  const API_URL = "http://localhost:9999";

  const fetchData = async () => {
    try {
      const [empRes, depRes, proRes, workRes] = await Promise.all([
        axios.get(`${API_URL}/employees`),
        axios.get(`${API_URL}/departments`),
        axios.get(`${API_URL}/projects`),
        axios.get(`${API_URL}/workons`),
      ]);
      setEmployees(empRes.data);
      setDepartments(depRes.data);
      setProjects(proRes.data);
      setWorkons(workRes.data);
    } catch (error) {
      console.error("Lỗi khi tải dữ liệu từ json-server:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Xử lý bật/tắt checkbox phòng ban
  const handleToggleDepartment = (depId) => {
    const idNum = Number(depId);
    setSelectedDepts((prev) =>
      prev.includes(idNum)
        ? prev.filter((id) => id !== idNum)
        : [...prev, idNum]
    );
  };

  return (
    <AppContext.Provider
      value={{
        employees,
        setEmployees,
        departments,
        projects,
        workons,
        selectedDepts,
        handleToggleDepartment,
        fetchData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};