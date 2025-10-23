import { useState, useEffect } from 'react';

export default function useAuthStatus() {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch('/api/check-token'); 
        const data = await res.json();
        
        if (data.loggedIn) {
          setIsAuthenticated(true);
          setUser(data.user); 
        } else {
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (error) {
        setIsAuthenticated(false);
        setUser(null);
      } finally {

        setIsLoading(false); 
      }
    }

    checkAuth();
  }, []); 

  return { user, isAuthenticated, isLoading };
}