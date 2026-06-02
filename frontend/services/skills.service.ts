import api from './api';

export class SkillsService {
  /**
   * Run a new skill gap report
   */
  static async analyzeGap(domain: string): Promise<any> {
    const response = await api.post('/api/skills/analyze', { domain });
    return response.data;
  }

  /**
   * Fetch the user's latest skill gap report details
   */
  static async getLatestReport(): Promise<any> {
    const response = await api.get('/api/skills/latest');
    return response.data;
  }
}
