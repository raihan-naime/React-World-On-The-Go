import React, { use, useState } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {

  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlags, setVisitedFlag] = useState([])

  const handleVisitedCountries = (country)=>{
    const visitedCountriesList = [...visitedCountries, country];
    setVisitedCountries(visitedCountriesList)
  }

  const handleVisitedFlag = (country) =>{
    const visitedFlagList = [...visitedFlags, country]
    setVisitedFlag(visitedFlagList)
    //  console.log(country);
     
  }

  //   console.log(countriesPromise);
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  //   console.log(countries);

  return (
    <div className="max-w-[1420px] mx-auto">
      <h1>Total Countries: {countries.length}</h1>
      <h1>Total Visited Countries: {visitedCountries.length}</h1>
      <h1>Amount of {visitedFlags.length > 1 ? 'Flags': 'Flag'} : {visitedFlags.length}</h1>

      <ol className="list-decimal ml-7 text-3xl font-semibold">
        {
          visitedCountries.map(country => <li key={country.ccn3.ccn3}>{country.name.common}</li>)
        }
      </ol>

      <div className="grid grid-cols-6 gap-5">
        {
          visitedFlags.map(flag => <img className="w-50 h-30 mb-5" key={flag.ccn3.ccn3}  src={flag.flags.flags.png}></img>)
        }
      </div>

      <div className="grid gap-5 grid-cols-3">
        {countries.map((country) => (
          <Country 
          key={country.ccn3.ccn3} 
          country={country}
          handleVisitedCountries = {handleVisitedCountries}
          handleVisitedFlag = {handleVisitedFlag}
          
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
