import { useEffect, useState } from "react";
import axios from "axios";


function Trainer() {
  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    getTrainers();
  }, []);

  const getTrainers = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/GetTrainer");
      setTrainers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <h2>Trainer List</h2>

      <table className="trainer-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>

        <tbody>
          {trainers.map((trainer) => (
            <tr key={trainer.id}>
              <td>{trainer.id}</td>
              <td>{trainer.name}</td>
              <td>{trainer.email}</td>
              <td>{trainer.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Trainer;