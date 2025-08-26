import Country from "./Country";
import { Link } from "react-router";
import type { CountryType } from "../utils/http";
import { memo } from "react";
import { motion } from "motion/react";
import { PuffLoader } from "react-spinners";

type CountriesProps = {
  countryList: CountryType[] | undefined;
};
const Countries = ({ countryList }: CountriesProps) => {
  if (!countryList) {
    return (
      <div className="pt-20 mx-auto flex justify-center">
        <div>
          <PuffLoader size={250} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <motion.ul
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 1.5 } }}
        className="grid px-12 lg:px-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-16"
      >
        {countryList.map((country) => {
          return (
            <motion.li layout key={country.name}>
              <Link to={country.name.toLowerCase()}>
                <Country
                  flagsImg={country.flagsImg}
                  capital={country.capital}
                  population={country.population}
                  region={country.region}
                  name={country.name}
                />
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
};

export default memo(Countries);
