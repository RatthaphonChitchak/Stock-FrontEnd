
import axios from 'axios';

class HttpClient {
  constructor(baseURL) {
    this.client = axios.create({
      baseURL: baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  get(url, params = {}) {
    console.log('GET Request URL:', url);
    return this.client.get(url, { params });
  }

  post(url, data) {
    return this.client.post(url, data);
  }

  put(url, data) {
    return this.client.put(url, data);
  }

  delete(id) {
    return this.client.delete(`/${id}`);
  }
}

export default new HttpClient('https://localhost:7292/Product/api/');