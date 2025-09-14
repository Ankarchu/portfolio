import React from "react";

const Footer = () => {
  return (
    <footer className="bg-purple-900 text-lime-200 px-8 py-20 md:px-24 text-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16">
        {/* Left side */}
        <div>
          <h2 className="uppercase tracking-wider text-2xl font-semibold mb-6">
            Say Hello
          </h2>

          <ul className="space-y-3 text-xl">
            <li>
              <a
                href="mailto:koniankurshukla@gmail.com"
                className="hover:underline"
              >
                koniankurshukla@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://t.me/yourtelegram"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                t.me/yourtelegram
              </a>
            </li>
          </ul>
        </div>

        {/* Middle or right side links */}
        <div className="grid grid-cols-1 gap-4 text-xl">
          <a href="#work" className="hover:underline">
            My Work
          </a>
          <a href="#shelf" className="hover:underline">
            My Shelf
          </a>
          <a href="#resume" className="hover:underline">
            My Résumé
          </a>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-lime-200/40 my-12" />

      {/* Bottom row */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-base md:text-lg">
        <p>© Ankur Shukla {new Date().getFullYear()}</p>

        <div className="flex gap-8 text-xl">
          <a href="#" className="hover:underline">TW</a>
          <a href="#" className="hover:underline">GH</a>
          <a href="#" className="hover:underline">LN</a>
          <a href="#" className="hover:underline">YT</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

