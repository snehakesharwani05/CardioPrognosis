
const STORAGE_KEY = "cardiopredict_history";

export const getPredictionHistory = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const savePrediction = (prediction) => {
  const history = getPredictionHistory();

  const newEntry = {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    ...prediction,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([newEntry, ...history].slice(0, 50))
  );

  return newEntry;
};

export const clearPredictionHistory = () => {
  localStorage.removeItem(STORAGE_KEY);
};
