import { useState, useEffect } from 'react';

/**
 * ServerDataDisplay Component
 * 
 * This component demonstrates asynchronous data fetching from a server.
 * It uses the useEffect hook to fetch data when the component mounts.
 * 
 * Features:
 * - Async data fetching with useEffect
 * - Loading state management
 * - Error handling
 * - Success state display
 */
const ServerDataDisplay = () => {
  // State for storing fetched users data
  const [users, setUsers] = useState([]);
  
  // State for tracking loading status
  const [loading, setLoading] = useState(true);
  
  // State for storing error messages
  const [error, setError] = useState(null);

  /**
   * Fetch data from API when component mounts
   * useEffect with empty dependency array runs once on mount
   */
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Set loading to true before fetching
        setLoading(true);
        setError(null);
        
        // Fetch data from JSONPlaceholder API
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        // Check if response is successful
        if (!response.ok) {
          throw new Error('Failed to fetch data from server');
        }
        
        // Parse JSON response
        const data = await response.json();
        
        // Store only first 5 users for better display
        setUsers(data.slice(0, 5));
        
        // Set loading to false after successful fetch
        setLoading(false);
      } catch (err) {
        // Handle errors
        setError(err.message);
        setLoading(false);
      }
    };

    // Call the async function
    fetchData();
  }, []); // Empty dependency array means this runs only once on mount

  return (
    <div className="server-data">
      <h2>Server Data (useEffect + Async API)</h2>
      <p className="section-description">
        This component fetches user data from JSONPlaceholder API on mount and handles loading/error states.
      </p>
      
      {/* Loading State */}
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading data from server...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="error-message">
          ⚠ Error: {error}
        </div>
      )}

      {/* Success State - Display Users */}
      {!loading && !error && (
        <div className="users-grid">
          {users.map(user => (
            <div key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p><strong>Username:</strong> {user.username}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>City:</strong> {user.address.city}</p>
              <p><strong>Company:</strong> {user.company.name}</p>
              <p><strong>Website:</strong> {user.website}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ServerDataDisplay;