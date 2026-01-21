// utils/api.ts
const API_BASE_URL = 'https://6970497f78fec16a63fd4971.mockapi.io';

export const api = {
  // Submit new complaint
  submitComplaint: async (data: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/complaints`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Submit error:', error);
      throw error;
    }
  },

  // Get complaint by ticket number and email
  getComplaint: async (ticketNumber: string, email: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/complaints`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch');
      }
      
      const complaints = await response.json();
      
      // Find matching complaint
      return complaints.find(
        (c: any) => 
          c.ticketNumber === ticketNumber && 
          c.email.toLowerCase() === email.toLowerCase()
      );
    } catch (error) {
      console.error('Get complaint error:', error);
      throw error;
    }
  },

  // Get all complaints (optional - for testing)
  getAllComplaints: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/complaints`);
      return await response.json();
    } catch (error) {
      console.error('Get all error:', error);
      throw error;
    }
  },
};