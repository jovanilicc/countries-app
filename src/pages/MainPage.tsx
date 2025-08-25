import CountryFilter from "../components/CountryFilter";
import CountryInput from "../components/CountryInput";
import Countries from "../components/Countries";
import { useState, useDeferredValue, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCountries } from "../utils/http";
export type RegionType =
  | "none"
  | "africa"
  | "americas"
  | "asia"
  | "europe"
  | "oceania";
const MainPage = () => {
  const {
    data: originalCountryList,
    isLoading,
    isPending,
    error,
  } = useQuery({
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
        <div className="flex py-10 justify-between items-center">
          <CountryInput
            searchQuery={searchQuery}
            handleSearch={handleSearch}
          ></CountryInput>
          <CountryFilter
            handleRegionFilter={handleRegionFilter}
          ></CountryFilter>
        </div>
        <Countries countryList={filteredCountryList} />
      </section>
    </>
  );
};
export default MainPage;
