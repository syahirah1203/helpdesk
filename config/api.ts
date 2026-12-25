const API_BASE_URL = 'https://6970497f78fec16a63fd4971.mockapi.io';

// fetch does not throw on 4xx/5xx, so check the status here
const getJson = async (response: Response) => {
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  return response.json();
};

export const api = {
  // USTM Complaints
  submitComplaint: async (data: any) => {
    const response = await fetch(`${API_BASE_URL}/complaints-ustm`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, department: 'USTM' }), // Add department field
    });
    return getJson(response);
  },

  getComplaintsByEmail: async (email: string, department: string = 'USTM') => {
    const response = await fetch(`${API_BASE_URL}/complaints-ustm`);
    const complaints = await getJson(response);
    return complaints.filter((c: any) => 
      c.email.toLowerCase() === email.toLowerCase() && 
      c.department === department
    );
  },

  // UPS Complaints
  submitUPSComplaint: async (data: any) => {
    const response = await fetch(`${API_BASE_URL}/complaints`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, department: 'UPS' }),
    });
    return getJson(response);
  },

  getUPSComplaintsByEmail: async (email: string) => {
    const response = await fetch(`${API_BASE_URL}/complaints`);
    const complaints = await getJson(response);
    return complaints.filter((c: any) => 
      c.email.toLowerCase() === email.toLowerCase()
    );
  },

  // Generic method
  getComplaintByTicket: async (ticketNumber: string, email: string) => {
    // Search in both USTM and UPS complaints
    const ustmResponse = await fetch(`${API_BASE_URL}/complaints-ustm`);
    const ustmComplaints = await getJson(ustmResponse);
    
    const upsResponse = await fetch(`${API_BASE_URL}/complaints`);
    const upsComplaints = await getJson(upsResponse);
    
    const allComplaints = [...ustmComplaints, ...upsComplaints];
    
    return allComplaints.find((c: any) => 
      c.ticketNumber === ticketNumber && 
      c.email.toLowerCase() === email.toLowerCase()
    );
  },
};