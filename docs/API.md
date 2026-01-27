# 🔌 API Documentation - Helpdesk POLIMAS

Complete API documentation for the Helpdesk POLIMAS backend integration.

## Table of Contents
- [Overview](#overview)
- [Base URL](#base-url)
- [Authentication](#authentication)
- [Endpoints](#endpoints)
- [Error Handling](#error-handling)
- [Rate Limiting](#rate-limiting)
- [Examples](#examples)
- [Testing](#testing)
- [Best Practices](#best-practices)

---

## Overview

The Helpdesk POLIMAS app currently uses MockAPI for development. This document describes the API structure that should be implemented in production.

### Technology Stack
- **Current:** MockAPI (Development)
- **Recommended Production:** 
  - Node.js + Express
  - PHP + Laravel
  - Python + FastAPI

### Data Format
- Request: JSON
- Response: JSON
- Encoding: UTF-8

---

## Base URL

### Development (MockAPI)
```
https://6970497f78fec16a63fd4971.mockapi.io
```

### Production (To be configured)
```
https://api.polimas.edu.my/helpdesk/v1
```

---

## Authentication

### Current Implementation
- No authentication for MockAPI
- User auth handled client-side with AsyncStorage

### Production Recommendations

**Option 1: JWT Tokens**
```http
Authorization: Bearer <jwt_token>
```

**Option 2: API Keys**
```http
X-API-Key: <api_key>
```

**Option 3: Session-based**
```http
Cookie: session_id=<session_token>
```

---

## Endpoints

### 1. Complaints - USTM

#### Submit USTM Complaint

**POST** `/complaints-ustm`

Creates a new USTM complaint.

**Request Body:**
```json
{
  "ticketNumber": "12345",
  "email": "student@polimas.edu.my",
  "name": "Ahmad Ali",
  "phone": "0123456789",
  "department": "USTM",
  "category": "Capaian Rangkaian",
  "subcategory": "-",
  "unit": "JKM",
  "location": "Makmal Komputer A",
  "description": "Ringkasan: Internet lambat\nKeterangan: Kelajuan internet sangat perlahan di makmal",
  "kategoriPengguna": "Pelajar",
  "status": "Diterima",
  "dateSubmitted": "2026-01-27T10:30:00.000Z",
  "lastUpdate": "2026-01-27T10:30:00.000Z"
}
```

**Success Response (201 Created):**
```json
{
  "id": "1",
  "ticketNumber": "12345",
  "email": "student@polimas.edu.my",
  "name": "Ahmad Ali",
  "phone": "0123456789",
  "department": "USTM",
  "category": "Capaian Rangkaian",
  "subcategory": "-",
  "unit": "JKM",
  "location": "Makmal Komputer A",
  "description": "Ringkasan: Internet lambat\nKeterangan: Kelajuan internet sangat perlahan di makmal",
  "kategoriPengguna": "Pelajar",
  "status": "Diterima",
  "dateSubmitted": "2026-01-27T10:30:00.000Z",
  "lastUpdate": "2026-01-27T10:30:00.000Z"
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Validation Error",
  "message": "Required field 'email' is missing",
  "code": "VALIDATION_ERROR"
}
```

---

#### Get USTM Complaints by Email

**GET** `/complaints-ustm?email={email}`

Retrieves all USTM complaints for a specific email.

**Query Parameters:**
- `email` (required): User's email address

**Example Request:**
```http
GET /complaints-ustm?email=student@polimas.edu.my
```

**Success Response (200 OK):**
```json
[
  {
    "id": "1",
    "ticketNumber": "12345",
    "email": "student@polimas.edu.my",
    "name": "Ahmad Ali",
    "department": "USTM",
    "category": "Capaian Rangkaian",
    "status": "Diterima",
    "dateSubmitted": "2026-01-27T10:30:00.000Z",
    ...
  },
  {
    "id": "2",
    "ticketNumber": "12346",
    "email": "student@polimas.edu.my",
    "name": "Ahmad Ali",
    "department": "USTM",
    "category": "CIDOS",
    "status": "Dalam Proses",
    "dateSubmitted": "2026-01-26T14:20:00.000Z",
    ...
  }
]
```

---

#### Get USTM Complaint by Ticket Number

**GET** `/complaints-ustm/{ticketNumber}?email={email}`

Retrieves a specific USTM complaint.

**Path Parameters:**
- `ticketNumber` (required): 5-digit ticket number

**Query Parameters:**
- `email` (required): User's email for verification

**Example Request:**
```http
GET /complaints-ustm/12345?email=student@polimas.edu.my
```

**Success Response (200 OK):**
```json
{
  "id": "1",
  "ticketNumber": "12345",
  "email": "student@polimas.edu.my",
  "name": "Ahmad Ali",
  "phone": "0123456789",
  "department": "USTM",
  "category": "Capaian Rangkaian",
  "subcategory": "-",
  "unit": "JKM",
  "location": "Makmal Komputer A",
  "description": "Ringkasan: Internet lambat\nKeterangan: Kelajuan internet sangat perlahan di makmal",
  "kategoriPengguna": "Pelajar",
  "status": "Diterima",
  "dateSubmitted": "2026-01-27T10:30:00.000Z",
  "lastUpdate": "2026-01-27T10:30:00.000Z"
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Not Found",
  "message": "Complaint with ticket number 12345 not found",
  "code": "COMPLAINT_NOT_FOUND"
}
```

---

### 2. Complaints - UPS

#### Submit UPS Complaint

**POST** `/complaints`

Creates a new UPS complaint.

**Request Body:**
```json
{
  "ticketNumber": "54321",
  "email": "staff@polimas.edu.my",
  "name": "Siti Aminah",
  "phone": "0198765432",
  "department": "UPS",
  "category": "Kerosakan Elektrikal",
  "subcategory": "Lampu Mentol",
  "unit": "JKA",
  "location": "Bilik Kuliah 3A",
  "description": "Lampu di bilik kuliah tidak berfungsi",
  "kategoriPengguna": "Kakitangan",
  "status": "Diterima",
  "dateSubmitted": "2026-01-27T11:00:00.000Z",
  "lastUpdate": "2026-01-27T11:00:00.000Z"
}
```

**Success Response (201 Created):**
```json
{
  "id": "1",
  "ticketNumber": "54321",
  "email": "staff@polimas.edu.my",
  "name": "Siti Aminah",
  "phone": "0198765432",
  "department": "UPS",
  "category": "Kerosakan Elektrikal",
  "subcategory": "Lampu Mentol",
  "unit": "JKA",
  "location": "Bilik Kuliah 3A",
  "description": "Lampu di bilik kuliah tidak berfungsi",
  "kategoriPengguna": "Kakitangan",
  "status": "Diterima",
  "dateSubmitted": "2026-01-27T11:00:00.000Z",
  "lastUpdate": "2026-01-27T11:00:00.000Z"
}
```

---

#### Get UPS Complaints by Email

**GET** `/complaints?email={email}`

Retrieves all UPS complaints for a specific email.

**Query Parameters:**
- `email` (required): User's email address

**Example Request:**
```http
GET /complaints?email=staff@polimas.edu.my
```

**Success Response (200 OK):**
```json
[
  {
    "id": "1",
    "ticketNumber": "54321",
    "email": "staff@polimas.edu.my",
    "name": "Siti Aminah",
    "department": "UPS",
    "category": "Kerosakan Elektrikal",
    "status": "Selesai",
    "dateSubmitted": "2026-01-27T11:00:00.000Z",
    ...
  }
]
```

---

### 3. User Authentication (Production)

#### Register User

**POST** `/auth/register`

Registers a new user.

**Request Body:**
```json
{
  "name": "Ahmad Ali",
  "email": "ahmad@polimas.edu.my",
  "phone": "0123456789",
  "password": "SecurePass123!"
}
```

**Success Response (201 Created):**
```json
{
  "user": {
    "id": "1",
    "name": "Ahmad Ali",
    "email": "ahmad@polimas.edu.my",
    "phone": "0123456789"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Registration successful"
}
```

**Error Response (409 Conflict):**
```json
{
  "error": "Conflict",
  "message": "Email already registered",
  "code": "EMAIL_EXISTS"
}
```

---

#### Login User

**POST** `/auth/login`

Authenticates a user.

**Request Body:**
```json
{
  "email": "ahmad@polimas.edu.my",
  "password": "SecurePass123!"
}
```

**Success Response (200 OK):**
```json
{
  "user": {
    "id": "1",
    "name": "Ahmad Ali",
    "email": "ahmad@polimas.edu.my",
    "phone": "0123456789"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "24h"
}
```

**Error Response (401 Unauthorized):**
```json
{
  "error": "Unauthorized",
  "message": "Invalid email or password",
  "code": "INVALID_CREDENTIALS"
}
```

---

#### Update User Profile

**PUT** `/auth/profile`

Updates user profile information.

**Headers:**
```http
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "Ahmad Ali Bin Abdullah",
  "phone": "0129876543"
}
```

**Success Response (200 OK):**
```json
{
  "user": {
    "id": "1",
    "name": "Ahmad Ali Bin Abdullah",
    "email": "ahmad@polimas.edu.my",
    "phone": "0129876543"
  },
  "message": "Profile updated successfully"
}
```

---

### 4. Admin Endpoints (Future)

#### Get All Complaints (Admin)

**GET** `/admin/complaints`

**Headers:**
```http
Authorization: Bearer <admin_token>
```

**Query Parameters:**
- `department` (optional): Filter by department (USTM/UPS)
- `status` (optional): Filter by status
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)

**Example Request:**
```http
GET /admin/complaints?department=USTM&status=Dalam Proses&page=1&limit=20
```

**Success Response (200 OK):**
```json
{
  "complaints": [
    {
      "id": "1",
      "ticketNumber": "12345",
      "email": "student@polimas.edu.my",
      "name": "Ahmad Ali",
      "department": "USTM",
      "category": "Capaian Rangkaian",
      "status": "Dalam Proses",
      "dateSubmitted": "2026-01-27T10:30:00.000Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 95,
    "itemsPerPage": 20
  }
}
```

---

#### Update Complaint Status (Admin)

**PATCH** `/admin/complaints/{id}/status`

**Headers:**
```http
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "status": "Dalam Proses",
  "notes": "Sedang dalam pembaikan"
}
```

**Success Response (200 OK):**
```json
{
  "complaint": {
    "id": "1",
    "ticketNumber": "12345",
    "status": "Dalam Proses",
    "lastUpdate": "2026-01-27T15:00:00.000Z"
  },
  "message": "Status updated successfully"
}
```

---

## Error Handling

### Error Response Format

All errors follow this format:
```json
{
  "error": "Error Type",
  "message": "Human-readable error message",
  "code": "ERROR_CODE",
  "details": {
    "field": "Specific field error (if applicable)"
  }
}
```

### HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET/PATCH |
| 201 | Created | Successful POST |
| 400 | Bad Request | Invalid input data |
| 401 | Unauthorized | Invalid/missing authentication |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate entry |
| 422 | Unprocessable Entity | Validation errors |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server error |
| 503 | Service Unavailable | Server maintenance |

### Common Error Codes
```typescript
{
  "VALIDATION_ERROR": "Input validation failed",
  "INVALID_CREDENTIALS": "Wrong email/password",
  "EMAIL_EXISTS": "Email already registered",
  "COMPLAINT_NOT_FOUND": "Complaint doesn't exist",
  "UNAUTHORIZED": "Authentication required",
  "FORBIDDEN": "Access denied",
  "RATE_LIMIT_EXCEEDED": "Too many requests",
  "SERVER_ERROR": "Internal server error"
}
```

---

## Rate Limiting

### Current Limits (Recommended)

- **Authenticated users:** 100 requests/minute
- **Unauthenticated:** 20 requests/minute
- **Admin users:** 200 requests/minute

### Rate Limit Headers
```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1706356800
```

### Rate Limit Exceeded Response (429)
```json
{
  "error": "Too Many Requests",
  "message": "Rate limit exceeded. Please try again in 60 seconds.",
  "code": "RATE_LIMIT_EXCEEDED",
  "retryAfter": 60
}
```

---

## Examples

### Example 1: Submit USTM Complaint (JavaScript/React Native)

```javascript
import { api } from '@/config/api';

const handleSubmitComplaint = async () => {
  const complaintData = {
    ticketNumber: '12345',
    email: user.email,
    name: user.name,
    phone: user.phone,
    department: 'USTM',
    category: 'Capaian Rangkaian',
    subcategory: '-',
    unit: 'JKM',
    location: 'Makmal Komputer A',
    description: 'Ringkasan: Internet lambat\nKeterangan: Kelajuan internet sangat perlahan',
    kategoriPengguna: 'Pelajar',
    status: 'Diterima',
    dateSubmitted: new Date().toISOString(),
    lastUpdate: new Date().toISOString(),
  };

  try {
    const result = await api.submitComplaint(complaintData);
    console.log('Success:', result);
    Alert.alert('Berjaya', 'Aduan telah dihantar!');
  } catch (error) {
    console.error('Error:', error);
    Alert.alert('Ralat', 'Gagal menghantar aduan');
  }
};
```

---

### Example 2: Get User Complaints (JavaScript/React Native)

```javascript
import { api } from '@/config/api';

const fetchUserComplaints = async () => {
  try {
    const complaints = await api.getComplaintsByEmail(user.email);
    setComplaints(complaints);
  } catch (error) {
    console.error('Error fetching complaints:', error);
  }
};

// Usage in component
useEffect(() => {
  fetchUserComplaints();
}, []);
```

---

### Example 3: Check Complaint Status (JavaScript/React Native)

```javascript
import { api } from '@/config/api';

const checkComplaintStatus = async (ticketNumber) => {
  try {
    const complaint = await api.getComplaintByTicket(ticketNumber, user.email);
    
    if (complaint) {
      console.log('Status:', complaint.status);
      console.log('Last Update:', complaint.lastUpdate);
      return complaint;
    }
  } catch (error) {
    if (error.code === 'COMPLAINT_NOT_FOUND') {
      Alert.alert('Tidak Dijumpai', 'Tiket tidak wujud');
    } else {
      console.error('Error:', error);
    }
  }
};
```

---

### Example 4: User Authentication Flow (JavaScript/React Native)

```javascript
import { api } from '@/config/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Register new user
const handleRegister = async (name, email, phone, password) => {
  try {
    const response = await fetch(`${api.BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password }),
    });

    const data = await response.json();

    if (response.ok) {
      // Save token and user data
      await AsyncStorage.setItem('authToken', data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(data.user));
      return data.user;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

// Login user
const handleLogin = async (email, password) => {
  try {
    const response = await fetch(`${api.BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      await AsyncStorage.setItem('authToken', data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(data.user));
      return data.user;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

// Update profile
const handleUpdateProfile = async (name, phone) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    
    const response = await fetch(`${api.BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ name, phone }),
    });

    const data = await response.json();

    if (response.ok) {
      await AsyncStorage.setItem('userData', JSON.stringify(data.user));
      return data.user;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Update error:', error);
    throw error;
  }
};
```

---

### Example 5: Error Handling Pattern (JavaScript/React Native)

```javascript
const apiCall = async (endpoint, options) => {
  try {
    const response = await fetch(endpoint, options);
    const data = await response.json();

    // Handle different status codes
    switch (response.status) {
      case 200:
      case 201:
        return data;
      
      case 400:
        throw new Error(data.message || 'Invalid request');
      
      case 401:
        // Redirect to login
        await AsyncStorage.removeItem('authToken');
        navigation.navigate('Login');
        throw new Error('Session expired. Please login again.');
      
      case 404:
        throw new Error('Resource not found');
      
      case 429:
        throw new Error(`Too many requests. Try again in ${data.retryAfter} seconds.`);
      
      case 500:
        throw new Error('Server error. Please try again later.');
      
      default:
        throw new Error(data.message || 'Unknown error occurred');
    }
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
```

---

### Example 6: Axios Implementation (Alternative)

```javascript
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create axios instance
const apiClient = axios.create({
  baseURL: 'https://api.polimas.edu.my/helpdesk/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    if (error.response) {
      // Handle specific status codes
      switch (error.response.status) {
        case 401:
          await AsyncStorage.removeItem('authToken');
          // Redirect to login
          break;
        case 429:
          console.log('Rate limit exceeded');
          break;
      }
    }
    return Promise.reject(error);
  }
);

// Usage
const submitComplaint = async (complaintData) => {
  try {
    const response = await apiClient.post('/complaints-ustm', complaintData);
    return response;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};
```

---

### Example 7: Admin Dashboard Implementation (JavaScript/React)

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [filters, setFilters] = useState({
    department: '',
    status: '',
    page: 1,
    limit: 20,
  });
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchComplaints();
  }, [filters]);

  const fetchComplaints = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const params = new URLSearchParams(filters).toString();
      
      const response = await axios.get(
        `https://api.polimas.edu.my/helpdesk/v1/admin/complaints?${params}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setComplaints(response.data.complaints);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching complaints:', error);
    }
  };

  const updateComplaintStatus = async (id, status, notes) => {
    try {
      const token = localStorage.getItem('adminToken');
      
      const response = await axios.patch(
        `https://api.polimas.edu.my/helpdesk/v1/admin/complaints/${id}/status`,
        { status, notes },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      // Refresh complaints list
      fetchComplaints();
      return response.data;
    } catch (error) {
      console.error('Error updating status:', error);
      throw error;
    }
  };

  return (
    <div>
      {/* Dashboard UI implementation */}
    </div>
  );
};
```

---

## Testing

### Manual Testing with cURL

#### Submit a complaint
```bash
curl -X POST https://6970497f78fec16a63fd4971.mockapi.io/complaints-ustm \
  -H "Content-Type: application/json" \
  -d '{
    "ticketNumber": "12345",
    "email": "test@polimas.edu.my",
    "name": "Test User",
    "phone": "0123456789",
    "department": "USTM",
    "category": "Capaian Rangkaian",
    "subcategory": "-",
    "unit": "JKM",
    "location": "Makmal A",
    "description": "Test complaint",
    "kategoriPengguna": "Pelajar",
    "status": "Diterima",
    "dateSubmitted": "2026-01-27T10:00:00.000Z",
    "lastUpdate": "2026-01-27T10:00:00.000Z"
  }'
```

#### Get complaints by email
```bash
curl -X GET "https://6970497f78fec16a63fd4971.mockapi.io/complaints-ustm?email=test@polimas.edu.my"
```

#### Get complaint by ticket number
```bash
curl -X GET "https://6970497f78fec16a63fd4971.mockapi.io/complaints-ustm/12345?email=test@polimas.edu.my"
```

---

### Testing with Postman

1. **Create a Collection** named "Helpdesk POLIMAS API"

2. **Add Environment Variables:**
   - `base_url`: `https://6970497f78fec16a63fd4971.mockapi.io`
   - `user_email`: `test@polimas.edu.my`
   - `ticket_number`: `12345`

3. **Create Test Requests:**
   - POST Submit USTM Complaint
   - GET All Complaints
   - GET Complaint by Ticket

4. **Add Tests** (Example for POST request):
```javascript
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

pm.test("Response has ticketNumber", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('ticketNumber');
});
```

---

## Best Practices

### 1. Security

- **Always use HTTPS** in production
- **Validate input** on both client and server
- **Sanitize user input** to prevent XSS and SQL injection
- **Implement rate limiting** to prevent abuse
- **Use secure password hashing** (bcrypt, Argon2)
- **Implement CORS** properly
- **Keep API keys secret** - never commit to version control

---

### 2. Performance

- **Use pagination** for large datasets
- **Implement caching** where appropriate
- **Optimize database queries** with indexes
- **Compress responses** with gzip
- **Use CDN** for static assets
- **Implement request timeout** (10-30 seconds)

---

### 3. Error Handling

- **Return appropriate HTTP status codes**
- **Provide clear error messages**
- **Log errors** for debugging
- **Don't expose sensitive information** in error messages
- **Handle network failures** gracefully
- **Implement retry logic** for failed requests

---

### 4. API Versioning

```
/v1/complaints-ustm
/v2/complaints-ustm
```

- **Version your API** from the start
- **Maintain backward compatibility** when possible
- **Deprecate old versions** gradually
- **Document breaking changes** clearly

---

### 5. Request/Response Optimization

- **Use meaningful field names**
- **Keep payloads small** - only send required data
- **Use ISO 8601** for dates (2026-01-27T10:30:00.000Z)
- **Implement field filtering** (?fields=id,name,status)
- **Support sorting** (?sort=dateSubmitted:desc)

---

### 6. Monitoring

- **Track API usage** and performance
- **Monitor error rates** and response times
- **Set up alerts** for critical issues
- **Log all API requests** (excluding sensitive data)
- **Use APM tools** (New Relic, DataDog, etc.)

---

### 7. Documentation

- **Keep documentation up-to-date**
- **Provide code examples** in multiple languages
- **Document all endpoints** with request/response examples
- **Include error scenarios** and how to handle them
- **Maintain a changelog** for API updates

---

## Migration from MockAPI to Production

### Step 1: Choose Backend Technology

Recommended options:
- **Node.js + Express** - Fast, JavaScript-based
- **PHP + Laravel** - Mature, well-documented
- **Python + FastAPI** - Modern, auto-generated docs

### Step 2: Set Up Database

Recommended: PostgreSQL or MySQL

**Schema Design:**
```sql
CREATE TABLE complaints_ustm (
  id SERIAL PRIMARY KEY,
  ticket_number VARCHAR(5) UNIQUE NOT NULL,
  email VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  department VARCHAR(10) NOT NULL,
  category VARCHAR(100) NOT NULL,
  subcategory VARCHAR(100),
  unit VARCHAR(50),
  location VARCHAR(255),
  description TEXT,
  kategori_pengguna VARCHAR(50),
  status VARCHAR(50) DEFAULT 'Diterima',
  date_submitted TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_update TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_ticket (ticket_number),
  INDEX idx_status (status)
);
```

### Step 3: Update API Base URL

**In config/api.js:**
```javascript
const BASE_URL = __DEV__ 
  ? 'https://6970497f78fec16a63fd4971.mockapi.io'
  : 'https://api.polimas.edu.my/helpdesk/v1';
```

### Step 4: Implement Authentication

Add JWT or session-based authentication for production.

### Step 5: Testing

- Unit tests for all endpoints
- Integration tests for workflows
- Load testing for performance
- Security testing (penetration testing)

---

## Support & Resources

### Documentation
- [MockAPI Documentation](https://mockapi.io/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Laravel API Documentation](https://laravel.com/docs/api-resources)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)

### Contact
For API-related questions or issues, contact:
- **Email:** helpdesk@polimas.edu.my
- **GitHub Issues:** [Create an issue](https://github.com/polimas/helpdesk-app/issues)

---

## Appendix

### A. Complete Data Model

```typescript
interface Complaint {
  id: string;
  ticketNumber: string;
  email: string;
  name: string;
  phone: string;
  department: 'USTM' | 'UPS';
  category: string;
  subcategory: string;
  unit: string;
  location: string;
  description: string;
  kategoriPengguna: 'Pelajar' | 'Kakitangan' | 'Lain-lain';
  status: 'Diterima' | 'Dalam Proses' | 'Selesai' | 'Dibatalkan';
  dateSubmitted: string; // ISO 8601
  lastUpdate: string; // ISO 8601
}

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  createdAt: string;
}

interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
  code?: string;
}
```

### B. Status Codes Reference

**Complaint Status:**
- `Diterima` - Complaint received
- `Dalam Proses` - In progress
- `Selesai` - Completed
- `Dibatalkan` - Cancelled

**User Categories:**
- `Pelajar` - Student
- `Kakitangan` - Staff
- `Lain-lain` - Others

---

**Document Version:** 1.0  
**Last Updated:** January 27, 2026  
**Author:** Helpdesk POLIMAS Development Team