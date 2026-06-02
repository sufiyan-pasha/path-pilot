import api from './api';

export class RoadmapService {
  /**
   * Generate standard resume-based roadmap
   */
  static async generateRoadmap(domain: string): Promise<any> {
    const response = await api.post('/api/roadmap/generate', { domain });
    return response.data;
  }

  /**
   * Generate custom fresher-mode roadmap
   */
  static async generateFresherRoadmap(
    domain: string,
    interests: string[],
    availableTime: string,
    learningStyle: string
  ): Promise<any> {
    const response = await api.post('/api/roadmap/generate-fresher', {
      domain,
      interests,
      availableTime,
      learningStyle
    });
    return response.data;
  }

  /**
   * Get the active roadmap curriculum details
   */
  static async getActiveRoadmap(): Promise<any> {
    const response = await api.get('/api/roadmap/active');
    return response.data;
  }

  /**
   * Save learning progress checkmarks
   */
  static async updateProgress(
    roadmapId: string,
    completedPhases: number[],
    completedSkills: string[]
  ): Promise<any> {
    const response = await api.put('/api/roadmap/update-progress', {
      roadmapId,
      completedPhases,
      completedSkills
    });
    return response.data;
  }
}
