import { Link } from "react-router-dom";
import pageNotFoundImage from "../assets/images/pagenotfound.png";
import { Button } from "../components";
import { useEffect } from "react";
export const PageNotFound = () => {
  useEffect(() => {
    document.title = "Page Not Found / Movies";
  });
  return (
    <main className="flex flex-col justify-center px-2">
      <section className="flex flex-col items-center py-4">
        <p className="text-7xl text-gray-700 font-bold my-10 dark:text-white">
          404, Oops!
        </p>
        <div className="max-w-lg">
          <img src={pageNotFoundImage} alt="404 Page Not Found" />
        </div>
        <div className="flex justify-center my-4">
          <Link to="/">
            <Button>Back To Movies</Button>
          </Link>
        </div>
      </section>
    </main>
  );
};
