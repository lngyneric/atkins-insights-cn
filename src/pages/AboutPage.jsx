import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const AboutPage = () => {
  const { t } = useLanguage();
  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
          {t('aboutTitle')}
        </h1>

        <div className="max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed space-y-6">
          <p>
            {t('aboutP1')}
          </p>
          <p>
            {t('aboutP2')}
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4">
            <li>{t('aboutL1')}</li>
            <li>{t('aboutL2')}</li>
            <li>{t('aboutL3')}</li>
            <li>{t('aboutL4')}</li>
            <li>{t('aboutL5')}</li>
            <li>{t('aboutL6')}</li>
            <li>{t('aboutL7')}</li>
          </ul>
          <p>
            {t('aboutP3')}
          </p>
          <p>
            {t('aboutP4')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;