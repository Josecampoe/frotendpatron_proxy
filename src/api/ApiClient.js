import axios from 'axios';

class ApiClient {
  static BASE_URL = import.meta.env.VITE_API_URL;

  static async generateText(userId, prompt) {
    const response = await axios.post(`${this.BASE_URL}/api/ai/generate`, { userId, prompt });
    return response.data;
  }

  static async getQuotaStatus(userId) {
    const response = await axios.get(`${this.BASE_URL}/api/quota/status`, { params: { userId } });
    return response.data;
  }

  static async getQuotaHistory(userId) {
    const response = await axios.get(`${this.BASE_URL}/api/quota/history`, { params: { userId } });
    return response.data;
  }

  static async upgradePlan(userId, targetPlan) {
    const response = await axios.post(`${this.BASE_URL}/api/quota/upgrade`, { userId, targetPlan });
    return response.data;
  }
}

export default ApiClient;
