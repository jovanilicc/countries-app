type CountryDetailProps = {
  informationTitle: string;
  informationContent: string;
};

const CountryDetail = ({
  informationTitle,
  informationContent,
}: CountryDetailProps) => {
  return (
    <p className="pb-1 text-wrap">
      <span className="font-bold">{informationTitle}: </span>
      {informationContent}
    </p>
  );
};

export default CountryDetail;
