import ThemeBtn from "./ThemeBtn";

const Header = () => {
  return (
    <header className="bg-primary-elements shadow-[0_3px_3px_-4px_black] px-4 relative z-10 mx-auto">
      <div className="max-w-[1472px] py-4 flex justify-between mx-auto">
        <h1 className="font-bold ">Where in the world?</h1>
        <ThemeBtn />
      </div>
    </header>
  );
};

export default Header;
