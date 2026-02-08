import axios from 'axios';

var API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  maxContentLength: Infinity,
  maxBodyLength: Infinity,
  timeout: 30000,
});

API.interceptors.request.use(
  function(config) {
    var token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = 'Bearer ' + token;
    }
    return config;
  },
  function(error) {
    return Promise.reject(error);
  }
);

API.interceptors.response.use(
  function(response) {
    return response;
  },
  function(error) {
    var message = 'Something went wrong';
    if (error.response && error.response.data && error.response.data.message) {
      message = error.response.data.message;
    } else if (error.message) {
      message = error.message;
    }
    return Promise.reject(new Error(message));
  }
);

export var authAPI = {
  register: async function(data: { name: string; email: string; password: string }) {
    var response = await API.post('/auth/register', data);
    return response.data;
  },

  login: async function(data: { email: string; password: string }) {
    var response = await API.post('/auth/login', data);
    return response.data;
  },

  getProfile: async function() {
    var response = await API.get('/auth/profile');
    return response.data;
  },
};

export var blogAPI = {
  getAll: async function() {
    var response = await API.get('/blogs');
    return response.data;
  },

  getById: async function(id: string) {
    var response = await API.get('/blogs/' + id);
    return response.data;
  },

  create: async function(data: { title: string; content: string; coverImage?: string; category?: string; tags?: string[] }) {
    var response = await API.post('/blogs', data);
    return response.data;
  },

  update: async function(id: string, data: { title?: string; content?: string; coverImage?: string; category?: string; tags?: string[] }) {
    var response = await API.put('/blogs/' + id, data);
    return response.data;
  },

  delete: async function(id: string) {
    var response = await API.delete('/blogs/' + id);
    return response.data;
  },
};

export var uploadAPI = {
  uploadImage: async function(file: File) {
    var formData = new FormData();
    formData.append('image', file);
    var response = await API.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      maxContentLength: Infinity,
      maxBodyLength: Infinity,
      timeout: 60000,
    });
    return response.data;
  },
};

export var commentAPI = {
  create: async function(blogId: string, data: { text: string }) {
    var response = await API.post('/blogs/' + blogId + '/comments', data);
    return response.data;
  },
};

export default API;
