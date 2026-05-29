import React, { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard";
import "./index.css";
const Pokemon = () => {
  const API = process.env.REACT_APP_POKEMON_API;

  //! make states to store the data
  // * 1. array of cards
  const [pokemonArr, setPokemonArr] = useState([]);

  //* 2 handdel loading and error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  // ! Fetch Data from API
  const fetchPokemon = async () => {
    try {
      // ! fetch the data from the main API
      const response = await fetch(API);
      const data = await response.json();

      // ! find the array of each link of each pokemon
      const pokemonArr = data.results;
      // console.log(pokemonArr);

      //! again fetch the actual data from each link of the array
      const detailed_Promise = pokemonArr.map(async (pokeArr) => {
        const innerUrl = pokeArr.url;
        const response = await fetch(innerUrl);
        const data = await response.json();
        return data;
      });
      //   console.log(detailed_Promise);

      //! the array is in the form of array of Promise
      //! Now convert it into the object array from the promise array using Promise.all(arr)

      const detailed_data = await Promise.all(detailed_Promise);
      // console.log(detailed_data);
      setPokemonArr(detailed_data);
      setLoading(false);
    } catch (error) {
      // console.log(error);
      setLoading(false);
      setError(error);
    }
  };

  // console.log(pokemonArr[0].name);

  useEffect(() => {
    fetchPokemon();
  }, []);

  //! search functionality
  const [search, setSearch] = useState("");
  const handleSearchInput = (event) => {
    setSearch(event.target.value);
  };
  // console.log(search);

  // ! Now filter out the cards, that are to be searched
  const SearchedArr = pokemonArr.filter((curCard)=>curCard.name.toLowerCase().includes(search.toLowerCase()));
  // console.log(SearchedArr);
  

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>error</h1>;
  }
  return (
    <>
      <section className="container">
        <header>
          <h1>Lets Catch pokemon</h1>
        </header>

        <div className="pokemon-search">
          <input
            type="text"
            placeholder="Search Your Pikachu..."
            value={search}
            onChange={handleSearchInput}
          />
        </div>

        <div>
          <ul className="cards">
            {/* {pokemonArr.map((curPokemon) => { */}
            {SearchedArr.map((curPokemon) => {
              return (
                <PokemonCard key={curPokemon.id} curPokemon={curPokemon} />
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
};

export default Pokemon;
