import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

function AdminUpdate() {
  const [problems, setProblems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get("/problem/getAllProblem")
      .then(res => setProblems(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Select Problem to Update</h1>

      {problems.map(p => (
        <div key={p._id} className="flex justify-between border p-3 mb-2">
          <span>{p.title}</span>
          <button
            className="btn btn-sm btn-warning"
            onClick={() => navigate(`/admin/problem/edit/${p._id}`)}
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminUpdate;
