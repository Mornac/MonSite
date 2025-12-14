'use client';

import {HeartHandshake} from 'lucide-react';
import {useAuth} from '@/lib/hooks/useAuth';
import MobileMenu from './MobileMenu';
import LoginDialog from '../uiStyled/LoginDialog';
import UserMenuDialog from '../uiStyled/UserMenuDialog';
import {usePathname, useRouter} from 'next/navigation';

const NAV_LINKS: Array<{label: string; section: string}> = [
  {label: 'Accueil', section: 'home'},
  {label: 'À propos', section: 'mission'},
  {label: 'Actions', section: 'actions'},
  {label: 'Actualités', section: 'blog'},
  {label: 'FAQ', section: 'faq'},
  {label: 'Dons', section: 'participation'},
  {label: 'Remerciements', section: 'remerciements'},
];

export default function Navbar() {
  const {user} = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const renderUserSection = () => {
    if (!user) return <LoginDialog />;
    return (
      <div className="flex items-center gap-3">
        <UserMenuDialog />
      </div>
    );
  };

  const handleNavigation = (sectionId: string) => {
    const selector = sectionId.startsWith('#') ? sectionId : `#${sectionId}`;
    if (pathname === '/') {
      const element = document.querySelector(selector);
      if (element) {
        element.scrollIntoView({behavior: 'smooth'});
        return;
      }
    }
    router.push(`/${selector}`);
  };

  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between bg-bg shadow-md">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
          <HeartHandshake className="w-4 h-4 text-white" />
        </div>
        <div className="flex flex-col leading-tight">
          <h1 className="font-heading text-xl text-text">Zafira</h1>
          <p className="text-primary text-xs font-medium">Solidaire</p>
        </div>
      </div>

      {/* Desktop navigation */}
      <div className="hidden md:flex items-center gap-6">
        {NAV_LINKS.map(({label, section}) => (
          <button
            key={section}
            onClick={() => handleNavigation(section)}
            className="text-text hover:text-primary transition-colors"
          >
            {label}
          </button>
        ))}
        {renderUserSection()}
      </div>

      {/* Mobile menu trigger */}
      <div className="md:hidden flex items-center gap-2">
        {renderUserSection()}
        <MobileMenu handleNavigation={handleNavigation} />
      </div>
    </nav>
  );
}
