
const BASE_URL = 'https://swapi.info/api/starships';

const index = async () => {
  try {
    const res = await fetch(BASE_URL);
    if (!res.ok) {
  // Throw an error if we get a response that doesn't 
  // hold valid starship data.
        throw new Error('Failed to fetch starships.');
    }

    const data = await res.json();

    return data;
  } catch (err) {
    return { results: [] };
  }
};

export { index };