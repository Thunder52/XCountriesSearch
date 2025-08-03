import { useState, useEffect } from "react";
import CountryCard from "./CountryCard";

const Countries = () => {
  const [countries, setCountries] = useState([]);
  const [filteredData,setFilteredData]=useState([]);

  const fetchData = async () => {
    try {
      const res = await fetch(
        "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
      );
      const data=await res.json();
      setCountries(data);
      setFilteredData(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const handleChange = (e) => {
    const value = e.target.value.toLowerCase();
    const filtered = countries.filter((country) =>
      country.common.toLowerCase().includes(value)
    );
    setFilteredData(filtered);
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <div className="search">
        <input type="text" placeholder="search" onChange={(e)=>handleChange(e)}/>
      </div>
    <div
      style={{
        display: "flex",
        flexWrap:"wrap",
        gap: "10px",
        justifyContent:"center",
        alignItems:"center",
        width:"100%"
      }}
    >
        {filteredData.map((country) => (
            <CountryCard key={country.common} name={country.common} flag={country.png} />
        ))}
    </div>
    </div>
  );
};

export default Countries;
