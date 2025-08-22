import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const ContactPage = () => {
  const { t } = useLanguage();
  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
          {t('contactTitle')}
        </h1>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">{t('contactFormTitle')}</h2>
            <form>
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2">{t('contactFormName')}</label>
                <input type="text" id="name" name="name" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">{t('contactFormEmail')}</label>
                <input type="email" id="email" name="email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">{t('contactFormMessage')}</label>
                <textarea id="message" name="message" rows="5" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors duration-300">
                {t('contactFormSend')}
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800">{t('contactOffice')}</h3>
              <p className="text-gray-600 mt-2">{t('contactOfficeAddress')}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">{t('contactEmailUs')}</h3>
              <p className="text-gray-600 mt-2">{t('contactEmailAddress')}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">{t('contactCallUs')}</h3>
              <p className="text-gray-600 mt-2">{t('contactPhoneNumber')}</p>
            </div>
            <div className="pt-4">
                <h3 className="text-xl font-semibold text-gray-800">{t('contactHours')}</h3>
                <p className="text-gray-600 mt-2">{t('contactHoursWeek')}</p>
                <p className="text-gray-600">{t('contactHoursWeekend')}</p>
            </div>
            <div className="pt-4">
                <h3 className="text-xl font-semibold text-gray-800">Our Mission</h3>
                <p className="text-gray-600 mt-2">{t('contactMission')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;