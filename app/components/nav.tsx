import Link from 'next/link';
import Github from './logos/github';
import Twitter from './logos/twitter';
import Linkedin from './logos/linkedin';

const navItems = {
  '/': {
    name: 'home',
  },
  '/work': {
    name: 'work',
  },
  '/blog': {
    name: 'blog',
  },
  '/projects': {
    name: 'projects',
  },
};

export function Navbar() {
  return (
    <aside className="-ml-[8px] mb-10 tracking-tight">
      <div className="lg:sticky lg:top-20">
        <nav
          className="flex flex-row items-start justify-between relative px-0 pb-0 fade md:overflow-auto scroll-pr-6 md:relative border-b border-gray-500"
          id="nav"
        >
          <div className="flex flex-row space-x-0 pr-10">
            {Object.entries(navItems).map(([path, { name }]) => {
              return (
                <Link
                  key={path}
                  href={path}
                  className="transition-all hover:text-neutral-800 dark:hover:text-neutral-200 flex align-middle relative py-1 px-2"
                >
                  {name} 
                </Link>
              );
            })}
          </div>
          <div className="flex flex-row">
            <Github />
            <Twitter />
            <Linkedin />
          </div>
        </nav>
      </div>
    </aside>
  );
}
