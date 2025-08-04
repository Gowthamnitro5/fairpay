import { mockUserData } from '../constants/mockData';

class JobRecommendationService {
  private analyzeSkills(skills: string[]): string[] {
    // Example logic for analyzing skills
    const recommendedJobs = [];
    if (skills.includes('driving')) {
      recommendedJobs.push('Delivery Driver');
    }
    if (skills.includes('cooking')) {
      recommendedJobs.push('Cook');
    }
    return recommendedJobs;
  }

  getJobRecommendations() {
    const { skills } = mockUserData.profile;
    const recommendedJobs = this.analyzeSkills(skills);
    return recommendedJobs;
  }
}

export default new JobRecommendationService();
