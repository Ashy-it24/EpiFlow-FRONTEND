import { useState, useEffect, useCallback } from 'react';
import { getBlocks } from '../utils/api';
import { MOCK_BLOCKS } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';

export const useBlocks = () => {
  const { demoMode } = useAuth();
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);

  const refetch = useCallback(() => {
    if (demoMode) {
      setBlocks(MOCK_BLOCKS);
      setLoading(false);
      return;
    }
    setLoading(true);
    getBlocks()
      .then((data) => setBlocks(Array.isArray(data) ? data : []))
      .catch(() => setBlocks([]))
      .finally(() => setLoading(false));
  }, [demoMode]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { blocks, loading, refetch, setBlocks };
};
