import { useState, useCallback } from 'react';
import ApiClient from '../api/ApiClient';

const useChat = (userId, onQuotaExceeded, onRateLimited) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(async (prompt) => {
    if (!prompt.trim()) return;

    const userMessage = { role: 'user', text: prompt, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const data = await ApiClient.generateText(userId, prompt);
      const aiMessage = {
        role: 'ai',
        text: data.text,
        tokensUsed: data.tokensUsed,
        processingTimeMs: data.processingTimeMs,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      const status = err.response?.status;
      const errorData = err.response?.data;

      if (status === 429) {
        onRateLimited(errorData?.retryAfterSeconds || 60);
        setMessages((prev) => [...prev, {
          role: 'error',
          text: `Límite de solicitudes alcanzado. Reintenta en ${errorData?.retryAfterSeconds || 60}s.`,
          timestamp: new Date(),
        }]);
      } else if (status === 402) {
        onQuotaExceeded();
        setMessages((prev) => [...prev, {
          role: 'error',
          text: 'Cuota mensual agotada. Por favor mejora tu plan.',
          timestamp: new Date(),
        }]);
      } else {
        setMessages((prev) => [...prev, {
          role: 'error',
          text: 'Ocurrió un error. Por favor intenta de nuevo.',
          timestamp: new Date(),
        }]);
      }
    } finally {
      setLoading(false);
    }
  }, [userId, onQuotaExceeded, onRateLimited]);

  return { messages, loading, sendMessage };
};

export default useChat;
