import { useState } from "react";

const Country = ({ country, handleVisitedCountries, handleVisitedFlag}) => {

  const [visited, setVisited] = useState(false);
  const handleVisited = () =>{
    setVisited(visited? false : true);
    handleVisitedCountries(country)
  }
  const countryName = country.name.common;
  const flag = country.flags.flags.png;
  const region = country.region.region;
  const capital = country.capital.capital[0];
  const population = country.population.population;
  // console.log(population);

  return (
    <div className={`bg-gray-300 p-5 border border-red-500 rounded-lg ${visited && 'bg-pink-300'}`}>
      <h2 className="text-3xl font-bold">Country Name: {countryName}</h2>
      <img className="w-80 h-50" src={flag}></img>
      <h3 className="text-3xl font-bold">Region Name: : {region}</h3>
      <h3 className="text-3xl font-bold">Capital Name: : {capital}</h3>
      <p className="text-2xl font-bold">{population >= 30000000? 'Overpopulated country': 'Underpopulated country'}</p>

      <button onClick={handleVisited}>{visited ? 'Visited' : 'Not Visited'}</button>
      <button onClick={() => {handleVisitedFlag(country)}} className="ml-2">Visited Flag</button>
      
    </div>
  );
};

export default Country;
