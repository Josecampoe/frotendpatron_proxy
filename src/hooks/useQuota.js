import { useState, useEffect, useCallback } from 'react';
import ApiClient from '../api/ApiClient';

const useQuota = (userId) => {
  const [quota, setQuota] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchQuota = useCallback(async () => {
    if (!userId) return;
    try {
      setLoading(true);
      const data = await ApiClient.getQuotaStatus(userId);
      setQuota(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Poll every 5 seconds
  useEffect(() => {
    fetchQuota();
    const interval = setInterval(fetchQuota, 5000);
    return () => clearInterval(interval);
  }, [fetchQuota]);

  return { quota, loading, error, refetch: fetchQuota };
};

export default useQuota;
