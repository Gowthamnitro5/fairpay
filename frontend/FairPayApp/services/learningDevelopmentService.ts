import { mockUserData } from '../constants/mockData';

class LearningDevelopmentService {
  private analyzeProfile() {
    const { skills, experience } = mockUserData.profile;
    const learningTips = [];

    if (skills.includes('driving')) {
      learningTips.push('Consider taking an advanced driving course.');
    }

    if (experience === 'beginner') {
      learningTips.push('Explore online tutorials to improve your skills.');
    }

    return learningTips;
  }

  getLearningSuggestions() {
    const suggestions = this.analyzeProfile();
    return suggestions;
  }
}

export default new LearningDevelopmentService();
