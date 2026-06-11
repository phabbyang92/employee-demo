import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5001/api/employees";

function App() {
  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "",
    department: "",
    salary: "",
  });

  const [editingId, setEditingId] = useState(null);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(API_URL);
      setEmployees(response.data);
    } catch (error) {
      console.error("Failed to fetch employees:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const employeeData = {
      ...formData,
      salary: Number(formData.salary),
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, employeeData);
      } else {
        await axios.post(API_URL, employeeData);
      }

      setFormData({
        name: "",
        email: "",
        position: "",
        department: "",
        salary: "",
      });

      setEditingId(null);
      fetchEmployees();
    } catch (error) {
      console.error("Failed to save employee:", error);
      alert("保存失败，请检查 email 是否重复，或者字段是否为空。");
    }
  };

  const handleEdit = (employee) => {
    setEditingId(employee._id);

    setFormData({
      name: employee.name,
      email: employee.email,
      position: employee.position,
      department: employee.department,
      salary: employee.salary,
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("确定要删除这个员工吗？");

    if (!confirmed) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchEmployees();
    } catch (error) {
      console.error("Failed to delete employee:", error);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);

    setFormData({
      name: "",
      email: "",
      position: "",
      department: "",
      salary: "",
    });
  };

  return (
    <div className="app">
      <h1>员工管理平台 Demo</h1>

      <div className="form-card">
        <h2>{editingId ? "编辑员工" : "新增员工"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="姓名"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="邮箱"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            name="position"
            placeholder="职位，例如 Software Engineer"
            value={formData.position}
            onChange={handleChange}
            required
          />

          <input
            name="department"
            placeholder="部门，例如 Engineering"
            value={formData.department}
            onChange={handleChange}
            required
          />

          <input
            name="salary"
            type="number"
            placeholder="薪资"
            value={formData.salary}
            onChange={handleChange}
            required
          />

          <div className="button-row">
            <button type="submit">{editingId ? "保存修改" : "新增员工"}</button>

            {editingId && (
              <button
                type="button"
                className="secondary"
                onClick={handleCancelEdit}
              >
                取消编辑
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="table-card">
        <h2>员工列表</h2>

        {employees.length === 0 ? (
          <p>暂无员工数据。</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>姓名</th>
                <th>邮箱</th>
                <th>职位</th>
                <th>部门</th>
                <th>薪资</th>
                <th>操作</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr key={employee._id}>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.position}</td>
                  <td>{employee.department}</td>
                  <td>${employee.salary}</td>
                  <td>
                    <button onClick={() => handleEdit(employee)}>编辑</button>
                    <button
                      className="danger"
                      onClick={() => handleDelete(employee._id)}
                    >
                      删除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;
