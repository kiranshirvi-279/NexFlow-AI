import axios from 'axios';

// Set up Axios client utilizing the Vite reverse proxy
const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Fetch metrics data, charts datasets, and recent events list for the main dashboard.
 * @returns {Promise<Object>} Dashboard overview payload.
 */
export const getDashboard = async () => {
  const response = await API.get('/dashboard');
  return response.data;
};

/**
 * Fetch active transaction pipelines and status logs for the Live Event Monitor.
 * @returns {Promise<Array>} Monitored pipelines array.
 */
export const getEvents = async () => {
  const response = await API.get('/events');
  return response.data;
};

/**
 * Trigger/simulate a new business event in the backend orchestrator.
 * @param {Object} eventData The event creation payload (event_type, description, priority).
 * @returns {Promise<Object>} The execution results from the orchestrator.
 */
export const createEvent = async (eventData) => {
  const response = await API.post('/events', eventData);
  return response.data;
};

/**
 * Fetch agent operational statuses, success rates, and latencies.
 * @returns {Promise<Array>} Monitored agents array.
 */
export const getAgents = async () => {
  const response = await API.get('/agents');
  return response.data;
};

/**
 * Toggle an agent's active operational state.
 * @param {string} id Unique agent ID.
 * @returns {Promise<Object>} Updated agent status.
 */
export const toggleAgentStatus = async (id) => {
  const response = await API.post(`/agents/${id}/toggle`);
  return response.data;
};

/**
 * Restart/reboot an active agent instance.
 * @param {string} id Unique agent ID.
 * @returns {Promise<Object>} Restarted agent details.
 */
export const restartAgent = async (id) => {
  const response = await API.post(`/agents/${id}/restart`);
  return response.data;
};

/**
 * Fetch pending human-in-the-loop approvals.
 * @returns {Promise<Array>} Pending approvals queue.
 */
export const getApprovals = async () => {
  const response = await API.get('/approvals');
  return response.data;
};

/**
 * Approve a pending human-in-the-loop validation request.
 * @param {string} id The unique validation request ID.
 * @returns {Promise<Object>} Action response.
 */
export const approveRequest = async (id) => {
  const response = await API.post(`/approvals/${id}/approve`);
  return response.data;
};

/**
 * Reject a pending human-in-the-loop validation request.
 * @param {string} id The unique validation request ID.
 * @returns {Promise<Object>} Action response.
 */
export const rejectRequest = async (id) => {
  const response = await API.post(`/approvals/${id}/reject`);
  return response.data;
};
