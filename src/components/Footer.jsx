import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-2">{t('footerTitle')}</h3>
            <p className="text-gray-400">{t('footerSlogan')}</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footerContact')}</h4>
            <ul className="space-y-2 text-gray-300">
              <li>{t('footerPhone')}</li>
              <li>{t('footerEmail')}</li>
              <li>{t('footerAddress')}</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footerLinks')}</h4>
             <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-blue-400">{t('navHome')}</a></li>
              <li><a href="/about" className="hover:text-blue-400">{t('navAbout')}</a></li>
              <li><a href="/contact" className="hover:text-blue-400">{t('navContact')}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-700 text-center text-gray-500">
          <p>{t('footerCopyright').replace('{year}', year)}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;