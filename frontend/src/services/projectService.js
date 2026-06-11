import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/projects';

const projectService = {
  createProject: async (projectData) => {
    const response = await axios.post(API_BASE_URL, projectData);
    return response.data;
  },

  getAllProjects: async (search = '', domain = '', page = 0, size = 10, sort = 'createdAt,desc') => {
    const response = await axios.get(API_BASE_URL, {
      params: { search, domain, page, size, sort }
    });
    return response.data;
  },

  getProjectById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
  },

  updateProject: async (id, projectData) => {
    const response = await axios.put(`${API_BASE_URL}/${id}`, projectData);
    return response.data;
  },

  deleteProject: async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/${id}`);
    return response.data;
  },

  getDashboardStats: async () => {
    const response = await axios.get(`${API_BASE_URL}/dashboard/stats`);
    return response.data;
  }
};

export default projectService;
