# AD312-React-Hook-Form-with-TanStack-Query-and-Mock-REST-APIs

William Anderson

AD312 

React Hook Form + TanStack Query Assignment
Overview

This project demonstrates the integration of React Hook Form with TanStack Query (React Query) to manage form state and server state using a mock REST API (JSON Server). The application fetches, displays, and updates a user profile while handling caching, validation, and error states.

Features
Fetch profile data using useQuery
Populate form using React Hook Form reset()
Update profile using useMutation
Cache invalidation after updates
Submit button disabled when no changes are made (isDirty)
Handles server-side validation errors
Loading state during data fetch
API Setup

Run JSON Server:
json-server --watch db.json --port 3001

API Endpoint:
http://localhost:3001/profile

Profile Data Structure

{
"username": "john_doe",
"email": "john@example.com",
"bio": "Software developer",
"notifications": true
}

How It Works
Fetch Data
Uses useQuery with key ["userProfile"]
Fetches profile from JSON Server
Auto-fills form using reset(data)
Update Data
Uses useMutation to send PUT request
On success:
Invalidates ["userProfile"] cache
Resets form with updated data
Validation
If email is "conflict@example.com", request fails
Error is displayed on email field using setError
Form Rules
Submit button disabled if:
No changes made (isDirty = false)
Mutation is loading
Test Cases
Normal Cases
Update username successfully
Update bio successfully
Update notifications successfully
Edge Cases
Email "conflict@example.com" triggers error
Submitting unchanged form is disabled
API failure is handled gracefully

Run Project

npm install
npm run dev
http://localhost:5176/

Author: William Anderson

