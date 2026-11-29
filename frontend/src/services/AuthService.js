import axios from './axios';

const login = (body) => {
  const url = '/auth/login';
  return axios.post(url, body).then((response) => {
    const userData = response.data?.data ?? response.data;
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData));
    }
    return response.data;
  });
};

const signup = (body) => {
  const url = '/auth/signup';
  return axios.post(url, body).then((response) => response.data);
};

const sendPasswordResetOtp = (body) => {
  const url = '/auth/forgot-password';
  return axios.post(url, body).then((response) => response.data);
};

const resetPassword = (body) => {
  const url = '/auth/reset-password';
  return axios.post(url, body).then((response) => response.data);
};

const logout = () => {
  localStorage.removeItem('user');
};

const getCurrentUser = () => {
  const raw = localStorage.getItem('user');
  if (!raw || raw === 'undefined') {
    localStorage.removeItem('user');
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.removeItem('user');
    return null;
  }
};

const AuthService = {
  login,
  signup,
  sendPasswordResetOtp,
  resetPassword,
  logout,
  getCurrentUser,
};

export default AuthService;
