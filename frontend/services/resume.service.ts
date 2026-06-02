import api from './api';

export class ResumeService {
  /**
   * Upload resume file and parse it
   */
  static async uploadResume(file: File): Promise<any> {
    const formData = new FormData();
    formData.append('resume', file);

    const response = await api.post('/api/resume/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  }

  /**
   * Fetch the user's latest resume analysis details
   */
  static async getLatestAnalysis(): Promise<any> {
    const response = await api.get('/api/resume/latest');
    return response.data;
  }
}
