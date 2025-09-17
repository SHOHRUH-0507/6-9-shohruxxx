import { useEffect, useState } from "react";

/**
 * Custom hook to fetch users from an API.
 * Если у тебя свой backend, замени ссылку API на свой URL.
 */
const API ="https://jsonplaceholder.typicode.com/users";

function useGetData() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    setLoading(true);
    try {
      const response = await fetch(API);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const json = await response.json();
      setData(json);
    } catch (err) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return { data, loading, error, refresh: getData };
}

export default useGetData;
