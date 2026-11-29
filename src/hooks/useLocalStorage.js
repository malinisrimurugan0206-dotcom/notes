import { useEffect, useState } from 'react';

/**
 * Works like useState, but also saves the value in the browser's localStorage.
 * The value is loaded again when the page is refreshed or reopened.
 *
 * @param {string} key - the localStorage key
 * @param {*} initialValue - used when nothing is saved yet
 */
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch (error) {
      console.error(`Could not read "${key}" from localStorage`, error);
      return initialValue;
    }
  });

  // Save whenever the value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Could not save "${key}" to localStorage`, error);
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
