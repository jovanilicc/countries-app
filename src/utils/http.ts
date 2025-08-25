interface CountryTypeRaw {
  capital: string[];
  flags: { png: string; svg: string; alt: string };
  name: { common: string };
  population: number;
  region: string;
}

export interface CountryType {
  capital: string;
  flagsImg: { png: string; svg: string; alt: string };
  name: string;
  population: number;
  region: string;
}
interface DetailCountryRaw {
  name: {
    common: string;
    nativeName: Record<string, { official: string; common: string }>;
  };
  flags: { png: string; svg: string; alt: string };
  currencies: Record<string, { name: string; symbol: string }>;
  languages: Record<string, string>;
  borders?: string[];
  capital?: string[];
  population: number;
  region: string;
  subregion: string;
  tld?: string[];
}
export interface DetailCountryType extends CountryType {
  nativeName: string;
  currencies: string;
  languages: string;
  subregion: string;
  topLevelDomain: string;
  borders: string[];
}

export const fetchCountries = async () => {
  const URL =
    "https://restcountries.com/v3.1/all?fields=flags,name,population,region,capital";
  const response = await fetch(URL);
  if (!response.ok) {
    throw new Error(`There was an issue with fetch. Error: ${response.status}`);
  }
  const data = await response.json();
  const countries: CountryType[] =
    data?.map((country: CountryTypeRaw) => {
      return {
        capital: country.capital[0],
        flagsImg: country.flags,
        name: country.name.common,
        population: country.population,
        region: country.region,
      };
    }) ?? [];
  return countries;
};
export const fetchCountry = async (slug: string | undefined) => {
  const URL =
    "https://restcountries.com/v3.1/name/" +
    slug +
    "?fields=name,flags,nativeName,population,region,subregion,capital,tld,currencies,languages,borders";
  const response = await fetch(URL);
  if (!response.ok) {
    throw new Error(`There was an issue with fetch. Error: ${response.status}`);
  }

  const data = (await response.json()) as DetailCountryRaw[];

  const countryRaw = data[0];

  const country: DetailCountryType = {
    flagsImg: countryRaw.flags,
    name: countryRaw.name.common,
    nativeName: Object.values(countryRaw.name.nativeName)[0].official,
    currencies: Object.values(countryRaw.currencies).map(
      (currency) => currency.name
    )[0],
    languages: Object.values(countryRaw.languages)[0],
    borders: countryRaw.borders || [],
    capital: countryRaw.capital?.[0] || "",
    population: countryRaw.population,
    region: countryRaw.region,
    subregion: countryRaw.subregion,
    topLevelDomain: countryRaw.tld?.[0] || "",
  };

  return country;
};
