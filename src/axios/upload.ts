import axios from 'axios';

export const instance = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_BACKEND_URL}/upload`,
    withCredentials: true,
    headers: {
        "Content-Type": "multipart/form-data"
    }
  });