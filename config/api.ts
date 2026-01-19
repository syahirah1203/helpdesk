/**
 * API Configuration for POLIMAS Helpdesk
 * Update these endpoints to match your actual API
 */

export const API_CONFIG = {
  BASE_URL: 'https://helpdesk.polimas.edu.my',
  
  ENDPOINTS: {
    COMPLAINTS: '/api/complaints',
    COMPLAINT_STATUS: '/api/complaints', // GET with query params
  },
};

/**
 * Get full URL for an endpoint
 */
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

