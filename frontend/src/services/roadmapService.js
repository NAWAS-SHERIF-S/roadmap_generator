import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/roadmaps';

const roadmapService = {
  generateRoadmap: async (projectId) => {
    const response = await axios.post(`${API_BASE_URL}/generate/${projectId}`);
    return response.data;
  },

  getRoadmapByProject: async (projectId) => {
    const response = await axios.get(`${API_BASE_URL}/project/${projectId}`);
    return response.data;
  },

  updateRoadmapStatus: async (id, status) => {
    const response = await axios.put(`${API_BASE_URL}/${id}`, { status });
    return response.data;
  },

  addCustomStep: async (projectId, stepData) => {
    const response = await axios.post(`${API_BASE_URL}/project/${projectId}`, stepData);
    return response.data;
  },

  deleteRoadmapStep: async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/${id}`);
    return response.data;
  }
};

export default roadmapService;
