type BorderCountriesProps = { borderCountries: string[] };
type CountryTabProps = { countryName: string };

const CountryTab = ({ countryName }: CountryTabProps) => {
  return (
    <li className=" border-4 border-input-text/15 rounded-md  text-center leading-none py-2 px-3">
      {countryName}
    </li>
  );
};

const BorderCountries = ({ borderCountries }: BorderCountriesProps) => {
  return (
    <div className="flex flex-col md:flex-row pt-7 md:pt-18 gap-4 md:items-center">
      <p className="font-bold shrink-0">Border Countries: </p>
      <ul className="flex gap-2 flex-wrap">
        {borderCountries.map((countryName) => {
          return <CountryTab key={countryName} countryName={countryName} />;
        })}
      </ul>
    </div>
  );
};

export default BorderCountries;
