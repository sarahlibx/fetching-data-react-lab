// src/App.jsx
import './App.css';
import { useState, useEffect } from 'react';
import StarshipSearch from "./components/StarshipSearch/StarshipSearch.jsx";
import StarshipList from './components/StarshipList/StarshipList.jsx';
import * as starshipService from './services/starshipService.js';

const App = () => {
  const [starshipsData, setStarshipsData] = useState([]);
  const [displayedStarships, setDisplayedStarships] = useState([]);

  useEffect(() => {
    const fetchStarships = async () => {
      const data = await starshipService.index();

      setStarshipsData(data.results);
      setDisplayedStarships(data.results);
    };
    fetchStarships();
  }, []);

  return (
    <>
    <h1>Starships</h1>
    <StarshipList starships={displayedStarships} />
    </>
  );
}

export default App;
