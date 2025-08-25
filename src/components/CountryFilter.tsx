import { useState } from "react";
import type { RegionType } from "../pages/MainPage";
import { AnimatePresence, motion } from "motion/react";
type CountryFilterPropsType = {
  handleRegionFilter: (region: RegionType) => void;
};
const selectItems: RegionType[] = [
  "none",
  "africa",
  "americas",
  "asia",
  "europe",
  "oceania",
];

const CountryFilter = ({ handleRegionFilter }: CountryFilterPropsType) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleFilter = (region: RegionType) => {
    handleRegionFilter(region);
  };
  return (
    <>
      <div className="relative max-w-max md:max-w-none basis-1/5 font-semibold">
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="bg-primary-elements cursor-pointer flex items-center justify-between p-3 pl-5 relative text-left rounded-sm shadow-[0_0px_5px_-2px] shadow-input-text w-full text-nowrap gap-2"
        >
          Filter by Region
          <span
            className={`transition duration-300 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              className="size-4 cursor-pointer"
            >
              {/* <!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--> */}
              <path d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.8 469.9 220.8 457.4 233.3L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.3 233.4C124.8 245.9 124.8 266.2 137.3 278.7L297.3 438.7z" />
            </svg>
          </span>
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.ul
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              exit={{ y: -20, opacity: 0 }}
              className="bg-primary-elements rounded-sm shadow-[0_0px_5px_-2px] w-full z-10 shadow-input-text absolute top-13"
            >
              {selectItems.map((region: RegionType) => (
                <motion.li
                  // whileTap={{ background: "var(--primary-bg)" }}
                  key={region}
                  className={`active:bg-primary-bg hover:bg-primary-bg cursor-pointer transition-colors duration-200 p-3 pl-5`}
                  onClick={() => handleFilter(region)}
                >
                  {region[0].toUpperCase() + region.slice(1)}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
export default CountryFilter;
