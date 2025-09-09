import API_Constants from '../constants/Api';
import jwtAxios from './jwtAxios';
import { message } from 'antd';

const endpoint = API_Constants.crud;

const crudService = {
  // Create
  create: (data, setLoading) => {
    setLoading?.(true);
    return jwtAxios
      .post(endpoint, data)
      .then((res) => {
        message.success(res.data?.message || 'Created successfully');
        return res.data;
      })
      .catch((error) => {
        message.error(error.response?.data?.message || 'Failed to create');
        throw error;
      })
      .finally(() => setLoading?.(false));
  },

  // Get all
  getAll: (setLoading) => {
    setLoading?.(true);
    return jwtAxios
      .get(endpoint)
      .then((res) => res.data)
      .catch((error) => {
        message.error(error.response?.data?.message || 'Failed to fetch list');
        throw error;
      })
      .finally(() => setLoading?.(false));
  },

  // Get by ID
  getById: (id, setLoading) => {
    setLoading?.(true);
    return jwtAxios
      .get(`${endpoint}/${id}`)
      .then((res) => res.data)
      .catch((error) => {
        message.error(
          error.response?.data?.message || 'Failed to fetch details',
        );
        throw error;
      })
      .finally(() => setLoading?.(false));
  },

  // Update
  update: (id, data, setLoading) => {
    setLoading?.(true);
    return jwtAxios
      .put(`${endpoint}/${id}`, data)
      .then((res) => {
        message.success(res.data?.message || 'Updated successfully');

        return res.data;
      })
      .catch((error) => {
        message.error(error.response?.data?.message || 'Failed to update');
        throw error;
      })
      .finally(() => setLoading?.(false));
  },

  // Delete
  remove: (id, setLoading) => {
    setLoading?.(true);
    return jwtAxios
      .delete(`${endpoint}/${id}`)
      .then((res) => {
        message.success(res.data?.message || 'Deleted successfully');

        return res.data;
      })
      .catch((error) => {
        message.error(error.response?.data?.message || 'Failed to delete');
        throw error;
      })
      .finally(() => setLoading?.(false));
  },
};

export default crudService;
