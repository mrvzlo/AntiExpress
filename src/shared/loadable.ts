import { useCallback, useRef, useState } from "react";

export function load<T>(request: () => Promise<T>, onSuccess: SuccessCall<T> = null) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loading = useRef<boolean>(false);

  const execute = useCallback(async () => {
    if (loading.current) return;
    loading.current = true;
    setLoading(true);
    setError("");

    try {
      const result = await request();
      setData(result);
      if (onSuccess) onSuccess(result);
    } catch (error) {
      setError(error as string);
    } finally {
      setLoading(false);
      loading.current = false;
    }
  }, [request]);

  return { data, isLoading, error, execute };
}

type SuccessCall<T> = ((x: T) => void) | null;
