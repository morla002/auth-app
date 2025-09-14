import React, { useEffect, useState } from "react";
import { getWorkers, addWorker, deleteWorker } from "../api"; // ✅ import API functions

export default function WorkerDashboard() {
  const [workers, setWorkers] = useState([]);
  const [newWorker, setNewWorker] = useState({
    name: "",
    skill: "",
    phone: "",
    location: "",
  });

  // ✅ Load workers from backend when page loads
  useEffect(() => {
    fetchWorkers();
  }, []);

  const fetchWorkers = async () => {
    try {
      const response = await getWorkers();
      setWorkers(response.data);
    } catch (error) {
      console.error("❌ Error fetching workers:", error);
    }
  };

  const handleAddWorker = async () => {
    const phoneRegex = /^[0-9]{10}$/; // ✅ allows only 10 digits

    if (!newWorker.name || !newWorker.skill || !newWorker.phone || !newWorker.location) {
      alert("All fields are required!");
      return;
    }

    if (!phoneRegex.test(newWorker.phone)) {
      alert("Phone number must be exactly 10 digits!");
      return;
    }

    try {
      await addWorker(newWorker);
      setNewWorker({ name: "", skill: "", phone: "", location: "" }); // clear form
      fetchWorkers(); // refresh list
    } catch (error) {
      console.error("❌ Error adding worker:", error);
    }
  };

  const handleDeleteWorker = async (id) => {
    try {
      await deleteWorker(id);
      fetchWorkers(); // refresh list
    } catch (error) {
      console.error("❌ Error deleting worker:", error);
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">👷 Worker Finder</h1>

      {/* Form to Add Worker */}
      <div className="flex flex-wrap gap-4 mb-6 justify-center">
        <input
          type="text"
          placeholder="Name"
          value={newWorker.name}
          onChange={(e) => setNewWorker({ ...newWorker, name: e.target.value })}
          className="border px-3 py-2 rounded-lg w-48"
        />
        <input
          type="text"
          placeholder="Skill"
          value={newWorker.skill}
          onChange={(e) => setNewWorker({ ...newWorker, skill: e.target.value })}
          className="border px-3 py-2 rounded-lg w-48"
        />
        <input
          type="tel"
          placeholder="Phone (10 digits)"
          value={newWorker.phone}
          onChange={(e) =>
            setNewWorker({ ...newWorker, phone: e.target.value.replace(/\D/g, "") }) // ✅ only numbers
          }
          maxLength={10} // ✅ restrict typing to 10 chars
          className="border px-3 py-2 rounded-lg w-48"
        />
        <input
          type="text"
          placeholder="Location"
          value={newWorker.location}
          onChange={(e) => setNewWorker({ ...newWorker, location: e.target.value })}
          className="border px-3 py-2 rounded-lg w-48"
        />
        <button
          onClick={handleAddWorker}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          ➕ Add Worker
        </button>
      </div>

      {/* Workers Table */}
      <div className="bg-white shadow-lg rounded-lg p-6 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Skill</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Location</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {workers.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center p-4 text-gray-500">
                  No workers found.
                </td>
              </tr>
            ) : (
              workers.map((worker) => (
                <tr key={worker.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{worker.id}</td>
                  <td className="p-3">{worker.name}</td>
                  <td className="p-3">{worker.skill}</td>
                  <td className="p-3">{worker.phone}</td>
                  <td className="p-3">{worker.location}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleDeleteWorker(worker.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
