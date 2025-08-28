import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <main>
      <section className="pt-15 text-center">
        <h1 className="text-2xl pb-4">Page not found.</h1>
        <p className="font-semibold pb-8">
          Oooops there appears to be an error. Please return by clicking on the
          link and try again.
        </p>
        <Link
          to="/"
          className="text-2xl font-bold border-2 bg-primary-elements py-2 px-5 rounded-sm"
        >
          Home
        </Link>
      </section>
    </main>
  );
};
export default ErrorPage;
