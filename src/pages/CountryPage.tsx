import BackBtn from "../components/BackBtn";
import SingleCountry from "../components/SingleCountry";

const CountryPage = () => {
  return (
    <section className="px-7 md:px-0 pt-12 lg:pt-25 pb-12">
      <BackBtn path="/"></BackBtn>

      <SingleCountry></SingleCountry>
    </section>
  );
};

export default CountryPage;
