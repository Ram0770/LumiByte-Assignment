export const mockSessions = [
  { id: 'session-001', title: 'Product Sales Analysis', timestamp: '2024-01-15' },
  { id: 'session-002', title: 'Customer Demographics', timestamp: '2024-01-16' },
  { id: 'session-003', title: 'Revenue Breakdown', timestamp: '2024-01-17' },
  { id: 'session-004', title: 'Marketing Campaign Results', timestamp: '2024-01-18' },
];

export const mockConversations = {
  'session-001': [
    {
      role: 'user',
      content: 'Show me product sales data',
      timestamp: '2024-01-15T10:00:00Z',
    },
    {
      role: 'assistant',
      content: 'Here is the product sales analysis for Q4 2023:',
      timestamp: '2024-01-15T10:00:05Z',
      tableData: [
        { product: 'Laptop Pro', units: 1250, revenue: '$1,875,000', growth: '+15%' },
        { product: 'Wireless Mouse', units: 3420, revenue: '$102,600', growth: '+8%' },
        { product: 'Keyboard', units: 2890, revenue: '$144,500', growth: '+12%' },
        { product: 'Monitor 27"', units: 980, revenue: '$392,000', growth: '+22%' },
      ],
    },
  ],
  'session-002': [
    {
      role: 'user',
      content: 'What are the customer demographics?',
      timestamp: '2024-01-16T14:30:00Z',
    },
    {
      role: 'assistant',
      content: 'Here is the breakdown of our customer base by age group:',
      timestamp: '2024-01-16T14:30:05Z',
      tableData: [
        { ageGroup: '18-24', percentage: '18%', count: '4,500', avgSpend: '$245' },
        { ageGroup: '25-34', percentage: '32%', count: '8,000', avgSpend: '$420' },
        { ageGroup: '35-44', percentage: '28%', count: '7,000', avgSpend: '$580' },
        { ageGroup: '45-54', percentage: '15%', count: '3,750', avgSpend: '$650' },
        { ageGroup: '55+', percentage: '7%', count: '1,750', avgSpend: '$380' },
      ],
    },
  ],
  'session-003': [
    {
      role: 'user',
      content: 'Show revenue by region',
      timestamp: '2024-01-17T09:15:00Z',
    },
    {
      role: 'assistant',
      content: 'Revenue breakdown by geographic region for 2023:',
      timestamp: '2024-01-17T09:15:05Z',
      tableData: [
        { region: 'North America', revenue: '$12,500,000', percentage: '42%', change: '+18%' },
        { region: 'Europe', revenue: '$8,750,000', percentage: '29%', change: '+12%' },
        { region: 'Asia Pacific', revenue: '$6,250,000', percentage: '21%', change: '+25%' },
        { region: 'Latin America', revenue: '$2,500,000', percentage: '8%', change: '+8%' },
      ],
    },
  ],
};

export const generateMockResponse = (question) => {
  const lowerQuestion = question.toLowerCase();

  if (lowerQuestion.includes('sales') || lowerQuestion.includes('product')) {
    return {
      content: 'Based on your query, here is the current product performance data:',
      tableData: [
        { product: 'Tablet X', units: 1580, revenue: '$790,000', margin: '35%' },
        { product: 'Smartphone Pro', units: 2240, revenue: '$1,792,000', margin: '42%' },
        { product: 'Smartwatch', units: 1920, revenue: '$576,000', margin: '38%' },
        { product: 'Headphones', units: 3150, revenue: '$472,500', margin: '45%' },
      ],
    };
  }

  if (lowerQuestion.includes('customer') || lowerQuestion.includes('user')) {
    return {
      content: 'Here is the customer engagement metrics summary:',
      tableData: [
        { metric: 'Daily Active Users', value: '125,000', change: '+8%', trend: 'up' },
        { metric: 'Monthly Active Users', value: '450,000', change: '+12%', trend: 'up' },
        { metric: 'Average Session Time', value: '18 min', change: '+5%', trend: 'up' },
        { metric: 'Churn Rate', value: '2.3%', change: '-0.5%', trend: 'down' },
      ],
    };
  }

  if (lowerQuestion.includes('revenue') || lowerQuestion.includes('financial')) {
    return {
      content: 'Financial performance overview for the current quarter:',
      tableData: [
        { quarter: 'Q1 2024', revenue: '$8,200,000', profit: '$2,460,000', margin: '30%' },
        { quarter: 'Q4 2023', revenue: '$7,800,000', profit: '$2,340,000', margin: '30%' },
        { quarter: 'Q3 2023', revenue: '$7,200,000', profit: '$2,160,000', margin: '30%' },
        { quarter: 'Q2 2023', revenue: '$6,900,000', profit: '$2,070,000', margin: '30%' },
      ],
    };
  }

  return {
    content: 'Here is some sample data related to your query:',
    tableData: [
      { category: 'Category A', value: '1,250', percentage: '35%', status: 'Active' },
      { category: 'Category B', value: '980', percentage: '28%', status: 'Active' },
      { category: 'Category C', value: '750', percentage: '21%', status: 'Active' },
      { category: 'Category D', value: '560', percentage: '16%', status: 'Pending' },
    ],
  };
};
