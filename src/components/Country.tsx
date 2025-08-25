import type { CountryType } from "../utils/http";

const Country = ({
  name,
  capital,
  population,
  region,
  flagsImg,
}: CountryType) => {
  return (
    <article className="rounded-lg overflow-hidden flex flex-col h-full">
      <div className="">
        <img
          src={flagsImg?.png}
          alt={flagsImg?.alt}
          className="h-[180px] w-full object-fill"
        />
      </div>
      <div className="py-8 px-6 bg-primary-elements h-full object-cover [&>p]:pb-1">
        <h3 className="font-bold text-xl pb-4">{name}</h3>
        <p>
          <strong>Population: </strong>
          {population.toLocaleString()}
        </p>
        <p>
          <strong>Region: </strong>
          {region}
        </p>
        <p>
          <strong>Capital: </strong>
          {capital}
        </p>
      </div>
    </article>
  );
};
export default Country;
