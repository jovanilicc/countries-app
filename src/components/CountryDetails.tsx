import CountryDetail from "./CountryDetail";

type CountryDetailsProps = {
  nativeName: string;
  currencies: string;
  languages: string;
  subregion: string;
  topLevelDomain: string;
  capital: string;
  population: number;
  region: string;
};
const CountryDetails = ({
  nativeName,
  currencies,
  languages,
  subregion,
  topLevelDomain,
  capital,
  population,
  region,
}: CountryDetailsProps) => {
  return (
    <div className="flex flex-col gap-7 md:gap-0 md:flex-row justify-between">
      <div>
        <CountryDetail
          informationTitle="Native name"
          informationContent={nativeName}
        ></CountryDetail>
        <CountryDetail
          informationTitle="Population"
          informationContent={population?.toLocaleString()}
        ></CountryDetail>
        <CountryDetail
          informationTitle="Region"
          informationContent={region}
        ></CountryDetail>
        <CountryDetail
          informationTitle="Sub Region"
          informationContent={subregion}
        ></CountryDetail>
        <CountryDetail
          informationTitle="Capital"
          informationContent={capital}
        ></CountryDetail>
      </div>
      <div>
        <CountryDetail
          informationTitle="Top Level Domain"
          informationContent={topLevelDomain}
        ></CountryDetail>
        <CountryDetail
          informationTitle="Currencies"
          informationContent={currencies}
        ></CountryDetail>
        <CountryDetail
          informationTitle="Languages"
          informationContent={languages}
        ></CountryDetail>
      </div>
    </div>
  );
};

export default CountryDetails;
