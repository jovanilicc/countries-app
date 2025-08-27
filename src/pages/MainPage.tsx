import CountryFilter from "../components/CountryFilter";
import SearchInput from "../components/SearchInput";
import Countries from "../components/Countries";
import { useState, useDeferredValue, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCountries } from "../utils/http";
import { PuffLoader } from "react-spinners";
export type RegionType =
  | "none"
  | "africa"
  | "americas"
  | "asia"
  | "europe"
  | "oceania";
const MainPage = () => {
  const { data: originalCountryList, error } = useQuery({
    queryKey: ["countries"],
    queryFn: () => fetchCountries(),
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<RegionType>("none");

  const deferredSearchQuery = useDeferredValue(searchQuery);
  const filteredCountryList = useMemo(() => {
    let result = originalCountryList ?? [];
    if (regionFilter !== "none") {
      result = result.filter(
        (country) => country.region.toLowerCase() === regionFilter
      );
    }
    if (deferredSearchQuery) {
      result = result.filter((country) =>
        country.name.toLowerCase().includes(deferredSearchQuery.toLowerCase())
      );
    }
    return result;
  }, [originalCountryList, regionFilter, deferredSearchQuery]);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputText = event.target.value;
    setSearchQuery(inputText);
  };
  const handleRegionFilter = (region: RegionType) => {
    setRegionFilter(region);
  };

  return (
    <>
      <section className="pb-20">
        <div className="flex-col gap-10 flex sm:flex-row py-10 px-6 sm:justify-between sm:items-center">
          <SearchInput
            searchQuery={searchQuery}
            handleSearch={handleSearch}
          ></SearchInput>
          <CountryFilter
            handleRegionFilter={handleRegionFilter}
          ></CountryFilter>
        </div>

        {originalCountryList ? (
          <Countries countryList={filteredCountryList} />
        ) : error ? (
          <p className="text-center pt-10 text-2xl">
            {error.message}.{" "}
            <span className="block">
              Please refresh the page or try again later.
            </span>
          </p>
        ) : (
          <div className="pt-20 mx-auto flex justify-center">
            <div>
              <PuffLoader size={250} />
            </div>
          </div>
        )}
      </section>
    </>
  );
};
export default MainPage;
