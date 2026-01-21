import { useEffect, useState } from "react";
import axios from "axios";

import "./App.css";

function App() {
const [name, setName] = useState("");
const [age, setAge] = useState("");
const [users, setUsers] = useState([]);


useEffect(() => {
fetchUsers();
}, []);


const fetchUsers = async () => {
const res = await axios.get("http://localhost:5000/users");
setUsers(res.data);
};


const submitUser = async () => {
await axios.post("http://localhost:5000/users", { name, age });
setName("");
setAge("");
fetchUsers();
};


const updateUser = async (id) => {
const newName = prompt("Enter new name:");
const newAge = prompt("Enter new age:");


if (!newName || !newAge) return;


await axios.put(`http://localhost:5000/users/${id}`, {
name: newName,
age: newAge
});
fetchUsers();
};


const deleteUser = async (id) => {
await axios.delete(`http://localhost:5000/users/${id}`);
fetchUsers();
};


return (
  <div className="container">
    <h2>User Management System</h2>

    <div className="form">
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={e => setAge(e.target.value)}
      />

      <button onClick={submitUser}>Submit</button>
    </div>

    <h3>User List</h3>

    {users.map(user => (
      <div className="card" key={user._id}>
        <span>{user.name} - {user.age}</span>
        <div>
          <button
            className="edit"
            onClick={() => updateUser(user._id)}
          >
            Edit
          </button>

          <button
            className="delete"
            onClick={() => deleteUser(user._id)}
          >
            Delete
          </button>
        </div>
      </div>
    ))}
  </div>
);

}

export default App;