const CountryCard = ({ name, flag }) => {
  return (
    <div className="countryCard">
      <img src={flag} alt={`${name} flag`} width={"75px"} height={"75px"}/>
      <p>{name}</p>
    </div>
  );
};

export default CountryCard;
