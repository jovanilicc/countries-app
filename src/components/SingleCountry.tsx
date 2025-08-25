import BorderCountries from "./BorderCountries";
import CountryDetails from "./CountryDetails";
import { fetchCountry } from "../utils/http";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";

const SingleCountry = () => {
  const slug = useParams()?.countryName;
  const {
    data: countryData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["country", { slug }],
    queryFn: () => fetchCountry(slug),
  });
  if (!countryData) {
    return <p>Loading...</p>;
  }
  const { name, borders, flagsImg, ...details } = countryData;
  return (
    <article className="pt-20 grid md:grid-cols-2 md:gap-10 xl:gap-20 items-center">
      <div>
        <img src={flagsImg.svg} alt={flagsImg.alt} />
      </div>
      <div className="pt-10 lg:pt-0">
        <h1 className="text-4xl font-extrabold pb-10">{name}</h1>
        <CountryDetails {...details}></CountryDetails>
        <BorderCountries borderCountries={borders}></BorderCountries>
      </div>
    </article>
  );
};

export default SingleCountry;
