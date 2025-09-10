// src/components/Footer.tsx
import { DIcons } from "dicons";
import ThemeToggle from "./ThemeToggle";

const navigation = {
  categories: [
    {
      id: "karate",
      name: "Karate",
      sections: [
        {
          id: "about",
          name: "About",
          items: [
            { name: "About", href: "/about" },
            { name: "Instructors", href: "/instructors" },
            { name: "Pricing", href: "/pricing" },
          ],
        },
        {
          id: "features",
          name: "Features",
          items: [
            { name: "Classes", href: "/classes" },
            { name: "Events", href: "/events" },
            { name: "Community", href: "/community" },
          ],
        },
        {
          id: "resources",
          name: "Resources",
          items: [
            { name: "Blog", href: "/blog" },
            { name: "Guides", href: "/guides" },
            { name: "FAQ", href: "/faq" },
          ],
        },
        {
          id: "company",
          name: "Company",
          items: [
            { name: "Contact", href: "/contact" },
            { name: "Terms", href: "/terms" },
            { name: "Privacy", href: "/privacy" },
          ],
        },
      ],
    },
  ],
};

const Underline = `hover:-translate-y-1 border border-dotted rounded-xl p-2.5 transition-transform`;

export function Footer() {
  return (
    <footer className="border-t border-zinc-700 bg-gray-900 text-white px-2 w-full">
      <div className="relative mx-auto grid max-w-7xl items-center justify-center gap-6 p-10 pb-0 md:flex">
        <a href="/">
          <p className="flex items-center justify-center rounded-full">
            <DIcons.Designali className="w-8 text-red-500" />
          </p>
        </a>
        <p className="bg-transparent text-center text-xs leading-4 text-zinc-400 md:text-left">
          Welcome to Karate Club, where discipline meets strength. We are dedicated to teaching the art of karate, fostering personal growth, and building a strong community. Our experienced instructors guide you through every step, from beginner to master. Join us to enhance your skills, confidence, and connection with others.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="border-b border-dotted border-zinc-700"></div>
        <div className="py-10">
          {navigation.categories.map((category) => (
            <div
              key={category.name}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 leading-6"
            >
              {category.sections.map((section) => (
                <div key={section.name}>
                  <h3 className="text-sm font-semibold text-white mb-2">{section.name}</h3>
                  <ul
                    role="list"
                    aria-labelledby={`${category.id}-${section.id}-heading-mobile`}
                    className="flex flex-col space-y-2"
                  >
                    {section.items.map((item) => (
                      <li key={item.name} className="flow-root">
                        <a
                          href={item.href}
                          className="text-sm text-zinc-400 hover:text-white"
                        >
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="border-b border-dotted border-zinc-700"></div>
      </div>

      <div className="flex flex-wrap justify-center gap-y-6">
        <div className="flex flex-wrap items-center justify-center gap-6 gap-y-4 px-6">
          <a
            aria-label="Email"
            href="mailto:contact@karateclub.com"
            rel="noreferrer"
            target="_blank"
            className={`${Underline} text-zinc-400 hover:text-white`}
          >
            <DIcons.Mail strokeWidth={1.5} className="h-5 w-5" />
          </a>
          <a
            aria-label="X"
            href="https://x.com/karateclub"
            rel="noreferrer"
            target="_blank"
            className={`${Underline} text-zinc-400 hover:text-white`}
          >
            <DIcons.X className="h-5 w-5" />
          </a>
          <a
            aria-label="Instagram"
            href="https://www.instagram.com/karateclub/"
            rel="noreferrer"
            target="_blank"
            className={`${Underline} text-zinc-400 hover:text-white`}
          >
            <DIcons.Instagram className="h-5 w-5" />
          </a>
          <a
            aria-label="Facebook"
            href="https://www.facebook.com/karateclub"
            rel="noreferrer"
            target="_blank"
            className={`${Underline} text-zinc-400 hover:text-white`}
          >
            <DIcons.Facebook className="h-5 w-5" />
          </a>
        </div>
        <ThemeToggle />
      </div>

      <div className="mx-auto mb-10 mt-10 flex flex-col justify-between text-center text-xs md:max-w-7xl">
        <div className="flex flex-row items-center justify-center gap-1 text-zinc-400">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>Karate Club. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}