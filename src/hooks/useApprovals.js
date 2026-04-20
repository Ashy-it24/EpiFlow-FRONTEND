import { useState, useEffect, useCallback } from 'react';
import { getPendingApprovals } from '../utils/api';
import { MOCK_APPROVALS } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';

export const useApprovals = () => {
  const { demoMode } = useAuth();
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);

  const refetch = useCallback(() => {
    if (demoMode) {
      setApprovals(MOCK_APPROVALS);
      setLoading(false);
      return;
    }
    setLoading(true);
    getPendingApprovals()
      .then((data) => setApprovals(Array.isArray(data) ? data : []))
      .catch(() => setApprovals([]))
      .finally(() => setLoading(false));
  }, [demoMode]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { approvals, loading, refetch };
};
