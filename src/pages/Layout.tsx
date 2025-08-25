import { Outlet } from "react-router";
import Header from "../components/Header";
import { createContext, useState } from "react";
type ThemeContextType = {
  theme: "light" | "dark";
  handleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType | null>(null);
const Layout = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const handleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
  return (
    <>
      <ThemeContext.Provider value={{ theme, handleTheme }}>
        <div
          className={`text-primary-text ${
            theme === "light" ? "dark-theme" : ""
          }`}
        >
          <Header />
          <main className="bg-primary-bg">
            <div className="max-w-[1472px] px-4 mx-auto min-h-screen">
              <Outlet />
            </div>
          </main>
        </div>
      </ThemeContext.Provider>
    </>
  );
};

export default Layout;
