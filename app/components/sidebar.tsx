'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  contactLinks,
  experienceLinks,
  sidebarProjectLinks,
  topLinks,
} from "../content/portfolio";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;
  const isProjectActive = (path: string) => pathname === path;
  const isExperienceActive = pathname.startsWith('/experience');

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:block fixed left-0 top-0 h-full w-56 bg-white border-r border-gray-200 flex flex-col pt-8 pb-8 px-6">
        <Link href="/" className="text-base font-medium text-gray-900 hover:text-gray-600 transition-colors mb-8">
          Tae Won
        </Link>

        {/* Top Section */}
        <nav className="space-y-1 mb-8">
          {topLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                isActive(href)
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Experience Section */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Experience</p>
          <nav className="space-y-1 mb-8">
            {experienceLinks.map(({ href, label }, idx) => (
              <Link
                key={idx}
                href={href}
                className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                  isExperienceActive
                    ? 'bg-gray-100 text-gray-900 font-medium'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Projects Section */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Projects</p>
          <nav className="space-y-1 mb-8">
            {sidebarProjectLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                  isProjectActive(href)
                    ? 'bg-gray-100 text-gray-900 font-medium'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact Section - at bottom */}
        <div className="mt-auto pt-8 border-t border-gray-200">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Contact</p>
          <nav className="space-y-1">
            {contactLinks.map(({ href, label, external }) =>
              external ? (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-3 py-2 text-sm rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  {label}
                </a>
              ) : (
                <Link
                  key={href}
                  href={href}
                  className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                    isActive(href)
                      ? 'bg-gray-100 text-gray-900 font-medium'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {label}
                </Link>
              )
            )}
          </nav>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 flex items-center px-6 z-40">
        <Link href="/" className="text-sm font-medium text-gray-900">
          Tae Won Han
        </Link>
      </div>
    </>
  );
}
