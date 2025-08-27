import BorderCountries from "./BorderCountries";
import CountryDetails from "./CountryDetails";
import { fetchCountry } from "../utils/http";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import { motion } from "motion/react";
import { PuffLoader } from "react-spinners";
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
  if (error) {
    return (
      <p className="text-center pt-10 text-2xl">
        {error.message}.{" "}
        <span className="block">Please go back and try again.</span>
      </p>
    );
  }
  if (!countryData) {
    return (
      <div className="pt-20 mx-auto flex justify-center">
        <div>
          <PuffLoader size={250} />
        </div>
      </div>
    );
  }

  const { name, borders, flagsImg, ...details } = countryData;
  return (
    <motion.article
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, when: "beforeChildren" }}
      className="pt-20 grid md:grid-cols-2 md:gap-10 xl:gap-20 items-center"
    >
      <div>
        <img src={flagsImg.svg} alt={flagsImg.alt} />
      </div>
      <div className="pt-10 lg:pt-0">
        <motion.h1
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            bounce: 0.7,
            duration: 1,
            delay: 0.6,
          }}
          className="text-4xl font-extrabold pb-10"
        >
          {name}
        </motion.h1>
        <CountryDetails {...details}></CountryDetails>
        <BorderCountries borderCountries={borders}></BorderCountries>
      </div>
    </motion.article>
  );
};

export default SingleCountry;
