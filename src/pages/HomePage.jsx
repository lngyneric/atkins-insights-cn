import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  ChatBubbleBottomCenterTextIcon, 
  ChartPieIcon, 
  GlobeAltIcon, 
  BriefcaseIcon 
} from '@heroicons/react/24/outline';

const Hero = () => {
  const { t } = useLanguage();
  return (
    <div
      className="relative bg-cover bg-center text-white"
      style={{ backgroundImage: "url('https://preview--mindful-metabolism-guide.lovable.app/assets/hero-cityscape-BHSCCk6o.jpg')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative container mx-auto px-6 py-40 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in-up">{t('heroTitle')}</h1>
        <p className="text-2xl md:text-3xl mb-8 animate-fade-in-up animation-delay-300">{t('heroSlogan')}</p>
        <div className="space-x-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105">
            {t('heroBtnDiscover')}
          </button>
          <button className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold py-3 px-8 rounded-full transition-all">
            {t('heroBtnLearn')}
          </button>
        </div>
      </div>
    </div>
  );
};

const AboutUsSection = () => {
  const { t } = useLanguage();
  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-800">{t('homeAboutTitle')}</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
          {t('homeAboutText')}
        </p>
      </div>
    </div>
  );
};

const ServicesSection = () => {
  const { t } = useLanguage();
  const services = [
    { icon: ChatBubbleBottomCenterTextIcon, title: t('service1Title'), text: t('service1Text') },
    { icon: ChartPieIcon, title: t('service2Title'), text: t('service2Text') },
    { icon: GlobeAltIcon, title: t('service3Title'), text: t('service3Text') },
    { icon: BriefcaseIcon, title: t('service4Title'), text: t('service4Text') },
  ];

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-800">{t('homeServicesTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <Icon className="h-16 w-16 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ExpertsSection = () => {
  const { t } = useLanguage();
  const industries = [
    { name: t('expertIndustry1') },
    { name: t('expertIndustry2') },
    { name: t('expertIndustry3') },
    { name: t('expertIndustry4') },
    { name: t('expertIndustry5') },
    { name: t('expertIndustry6') },
    { name: t('expertIndustry7') },
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-800">{t('homeExpertsTitle')}</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {industries.map((industry, index) => (
            <div key={index} className="bg-white text-gray-700 font-medium py-3 px-6 rounded-full shadow-md hover:bg-blue-600 hover:text-white transition-colors duration-300 cursor-pointer">
              {industry.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ClientsSection = () => {
    const { t } = useLanguage();
    const clients = ["Client A", "Client B", "Client C", "Client D", "Client E", "Client F"];
    return (
        <div className="py-20 bg-white">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold mb-6 text-gray-800">{t('homeClientsTitle')}</h2>
                <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed mb-12">
                    {t('homeClientsText')}
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
                    {clients.map((client, index) => (
                        <div key={index} className="text-2xl font-semibold text-gray-500">
                            {client}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const HomeContactSection = () => {
  const { t } = useLanguage();
  return (
    <div className="bg-blue-700 text-white">
      <div className="container mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">{t('homeContactTitle')}</h2>
        <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">{t('homeContactText')}</p>
        <Link to="/contact">
            <button className="bg-white text-blue-700 font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 hover:bg-gray-100">
                {t('homeContactBtn')}
            </button>
        </Link>
      </div>
    </div>
  );
};

const HomePage = () => {
  return (
    <div>
      <Hero />
      <AboutUsSection />
      <ServicesSection />
      <ExpertsSection />
      <ClientsSection />
      <HomeContactSection />
    </div>
  );
};

export default HomePage;