import { mockUserData } from '../constants/mockData';

class FinancialInsightsService {
  private analyzeTransactions() {
    const { transactions } = mockUserData;
    const insights = {
      totalIncome: 0,
      totalExpense: 0,
      savingsOpportunities: []
    };

    transactions.forEach(transaction => {
      if (transaction.amount > 0) {
        insights.totalIncome += transaction.amount;
      } else {
        insights.totalExpense += Math.abs(transaction.amount);
      }
    });

    if (insights.totalExpense > insights.totalIncome * 0.8) {
      insights.savingsOpportunities.push('Consider reducing unnecessary expenses');
    }

    return insights;
  }

  getFinancialInsights() {
    const insights = this.analyzeTransactions();
    return insights;
  }
}

export default new FinancialInsightsService();
