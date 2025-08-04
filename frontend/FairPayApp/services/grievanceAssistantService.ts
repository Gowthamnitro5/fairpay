import * as Dialogflow from 'react-native-dialogflow';

class GrievanceAssistantService {
  private setupAgent() {
    // Setup Dialogflow with credentials
    Dialogflow.setConfiguration(
      '<Your Client Access Token>',
      Dialogflow.LANG_ENGLISH
    );
  }

  async sendGrievance(query: string, onSuccess: (result: any) => void, onError: (error: any) => void) {
    try {
      await Dialogflow.requestQuery(query,
        (result: any) => onSuccess(result),
        (error: any) => onError(error)
      );
    } catch (error) {
      console.error('Dialogflow request error:', error);
      onError(error);
    }
  }

  async getSuggestedActions() {
    // Example of suggested actions
    return [
      'Raise payment issue',
      'Report harassment',
      'Follow up on existing complaint'
    ];
  }
}

export default new GrievanceAssistantService();
