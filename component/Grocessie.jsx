import React, { useEffect, useState } from "react";
import axios from "axios";

function Grocessie() {
  const [inputData, setInputData] = useState("");
  const [api, setApi] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setInputData(e.target.value);
  };

  const handleget = async () => {
    try {
      const res = await axios.get("http://localhost:3000/todoList");
      setApi(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addSubmit = async () => {
    const body = {
      Data: inputData,
    };

    try {
      if (editId) {
        await axios.put(`http://localhost:3000/todoList/${editId}`, body);
        alert("Data updated successfully");
        setEditId(null);
      } else {
        await axios.post("http://localhost:3000/todoList", body);
        alert("Data sent successfully");
      }

      setInputData("");
      handleget();
    } catch (err) {
      console.log(err);
    }
  };

  const handledelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/todoList/${id}`);
      handleget();
    } catch (err) {
      console.log(err);
    }
  };

  const handleedit = () => {
     
  };

  useEffect(() => {
    handleget();
  }, []);

  return (
    <>
      <h1>List</h1>

      <input
        placeholder="Enter item"
        value={inputData}
        onChange={handleChange}
      />

      <button onClick={addSubmit}>
        {editId ? "Update" : "Submit"}
      </button>

      {api.map((da) => (
        <div key={da.id}>
          <h2>{da.Data}</h2>

          <button onClick={() => handleedit(da)}>Edit</button>
          <button onClick={() => handledelete(da.id)}>Delete</button>
        </div>
      ))}
    </>
  );
}

export default Grocessie;