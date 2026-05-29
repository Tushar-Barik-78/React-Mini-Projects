import React from "react";

const PokemonCard = ({ curPokemon }) => {
  const pokeType = curPokemon.types.map((value)=>value.type.name).join(", " );
  // console.log(pokeType);
  
  return (
    <li className="pokemon-card">
      <figure>
        <img
          className="pokemon-image"
          src={curPokemon.sprites.other.dream_world.front_default}
          alt={curPokemon.name}
        />
      </figure>

      
      <h1 className="pokemon-name">{curPokemon.name}</h1>
      

      <div className="pokemon-highlight">
        <p>{pokeType}</p>
      </div>

      <div className="grid-three-cols">
        <p className="pokemon-info">
          <span>Height:</span> {curPokemon.height}
        </p>
        <p className="pokemon-info">
          <span>weight:</span> {curPokemon.weight}
        </p>
        <p className="pokemon-info">
          <span>speed:</span> {curPokemon.stats[5].base_stat}
        </p>
      </div>

      <div className="grid-three-cols">
        <div className="pokemon-info">
          <p>{curPokemon.base_experience}</p>
          <span>Experience:</span>
        </div>
        <div className="pokemon-info">
          <p>{curPokemon.stats[1].base_stat}</p>
          <span>Attack:</span>
        </div>
        <div className="pokemon-info">
          <p>
            {curPokemon.abilities.map((abilityInfo)=>abilityInfo.ability.name).slice(0,1).join(", ")}</p>
          <span>Abilities: </span>
        </div>
      </div>
    </li>
  );
};

export default PokemonCard;