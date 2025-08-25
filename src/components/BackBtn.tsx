import { Link } from "react-router";

type BackBtnPropsType = { path: string };
const BackBtn = ({ path }: BackBtnPropsType) => {
  return (
    <Link
      to={path}
      className="flex items-center gap-3 p-1 py-2 rounded-sm  border-4 border-input-text/15 max-w-30 justify-center leading-none"
    >
      <span>
        {/* shadow-[0_0px_0px_0_black] */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          className="size-4 fill-primary-text"
        >
          {/* <!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--> */}
          <path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 105.4-105.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z" />
        </svg>
      </span>
      Back
    </Link>
  );
};

export default BackBtn;
