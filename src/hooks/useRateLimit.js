import { useState, useEffect } from 'react';

const useRateLimit = (retryAfterSeconds) => {
  const [countdown, setCountdown] = useState(0);
  const [isLimited, setIsLimited] = useState(false);

  const triggerLimit = (seconds) => {
    setCountdown(seconds);
    setIsLimited(true);
  };

  useEffect(() => {
    if (retryAfterSeconds > 0) triggerLimit(retryAfterSeconds);
  }, [retryAfterSeconds]);

  useEffect(() => {
    if (countdown <= 0) {
      setIsLimited(false);
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  return { isLimited, countdown, triggerLimit };
};

export default useRateLimit;
