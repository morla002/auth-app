import React, { useEffect, useState } from "react";
import axios from "axios";
import { getWorkers } from "../api"; // ✅ reuse API for workers

export default function CustomerDashboard() {
  const [workers, setWorkers] = useState([]);
  const [search, setSearch] = useState("");
  const [feedbacks, setFeedbacks] = useState({});
  const [newFeedback, setNewFeedback] = useState({});

  // Fetch workers + their feedbacks
  useEffect(() => {
    fetchWorkers();
  }, []);

  const fetchWorkers = async () => {
    try {
      const res = await getWorkers();
      setWorkers(res.data);

      // Fetch feedbacks for each worker
      res.data.forEach(async (worker) => {
        const fbRes = await axios.get(
          `http://localhost:8080/api/feedback/worker/${worker.id}`
        );
        setFeedbacks((prev) => ({ ...prev, [worker.id]: fbRes.data }));
      });
    } catch (err) {
      console.error("❌ Error fetching workers:", err);
    }
  };

  // Handle feedback submit
  const handleSubmitFeedback = async (workerId) => {
    if (!newFeedback[workerId]) return;

    try {
      await axios.post("http://localhost:8080/api/feedback", {
        workerId,
        comment: newFeedback[workerId],
      });
      setNewFeedback({ ...newFeedback, [workerId]: "" });
      fetchWorkers(); // refresh feedbacks
    } catch (err) {
      console.error("❌ Error submitting feedback:", err);
    }
  };

  // Filter workers by skill
  const filteredWorkers = workers.filter((w) =>
    w.skill.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-green-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">👤 Customer Dashboard</h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="🔍 Search workers by skill..."
          className="border px-3 py-2 rounded-lg w-96"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Worker Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorkers.length === 0 ? (
          <p className="text-gray-500 text-center col-span-full">
            No workers found.
          </p>
        ) : (
          filteredWorkers.map((worker) => (
            <div key={worker.id} className="bg-white shadow-md rounded-lg p-5">
              <h2 className="text-xl font-semibold">{worker.name}</h2>
              <p className="text-gray-600">Skill: {worker.skill}</p>
              <p className="text-gray-600">Phone: {worker.phone}</p>

              {/* Feedback List */}
              <div className="mt-4">
                <h3 className="font-semibold">Feedbacks:</h3>
                <ul className="list-disc ml-5 text-gray-700">
                  {feedbacks[worker.id]?.length > 0 ? (
                    feedbacks[worker.id].map((fb, idx) => (
                      <li key={idx}>{fb.comment}</li>
                    ))
                  ) : (
                    <p className="text-gray-400">No feedback yet</p>
                  )}
                </ul>
              </div>

              {/* Add Feedback */}
              <div className="mt-3">
                <input
                  type="text"
                  placeholder="Write feedback..."
                  className="border p-2 rounded w-full"
                  value={newFeedback[worker.id] || ""}
                  onChange={(e) =>
                    setNewFeedback({ ...newFeedback, [worker.id]: e.target.value })
                  }
                />
                <button
                  onClick={() => handleSubmitFeedback(worker.id)}
                  className="bg-blue-600 text-white px-3 py-1 mt-2 rounded hover:bg-blue-700"
                >
                  Submit Feedback
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
