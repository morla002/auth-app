import axios from "axios";

const AUTH_API_URL = "http://localhost:8080/api/auth";
const WORKER_API_URL = "http://localhost:8080/api/workers";

// =======================
// AUTH APIs
// =======================
export const registerUser = async (userData) => {
  return axios.post(`${AUTH_API_URL}/register`, userData, {
    headers: { "Content-Type": "application/json" },
  });
};

export const loginUser = async (userData) => {
  return axios.post(`${AUTH_API_URL}/login`, userData, {
    headers: { "Content-Type": "application/json" },
  });
};

// =======================
// WORKERS APIs
// =======================

// ✅ Fetch all workers
export const getWorkers = () => axios.get(WORKER_API_URL);

// ✅ Add worker (with phone validation)
export const addWorker = (worker) => {
  // Phone validation before hitting backend
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(worker.phone)) {
    return Promise.reject(new Error("Phone must be exactly 10 digits"));
  }

  return axios.post(WORKER_API_URL, worker, {
    headers: { "Content-Type": "application/json" },
  });
};

// ✅ Update worker (with validation)
export const updateWorker = (id, worker) => {
  const phoneRegex = /^[0-9]{10}$/;
  if (worker.phone && !phoneRegex.test(worker.phone)) {
    return Promise.reject(new Error("Phone must be exactly 10 digits"));
  }

  return axios.put(`${WORKER_API_URL}/${id}`, worker, {
    headers: { "Content-Type": "application/json" },
  });
};

// ✅ Delete worker
export const deleteWorker = (id) => axios.delete(`${WORKER_API_URL}/${id}`);
