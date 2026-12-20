import React, { useEffect, useRef, useState } from 'react';
import {
  FaUserCheck,
  FaShieldAlt,
  FaClock,
  FaArrowRight,
  FaCheckCircle,
  FaStar,
  FaUsers,
  FaHandshake,
  FaAward,
  FaHeadset,
  FaQuoteLeft,
} from 'react-icons/fa';
import Aimg1 from '../../assets/skilled_professionals.jpg';
import Aimg2 from '../../assets/secure_platform.jpg';
import Aimg3 from '../../assets/convenient_hiring.png';
import Footer from '../../Components/customer/Footer'
import { useNavigate } from 'react-router-dom';

function AboutUs() {
  const AboutData = [
    {
      id: 1,
      img: Aimg1,
      title: 'Skilled Professionals',
      description:
        'We connect you with experienced workers ready to handle any task with expertise and dedication.',
      icon: <FaUserCheck className="text-blue-600 dark:text-purple-400" />,
      points: [
        'Background-verified workers',
        '10+ years average experience',
        'Specialists in 50+ trades',
      ],
      stat: { value: '5,000+', label: 'Verified Pros' },
    },
    {
      id: 2,
      img: Aimg2,
      title: 'Secure Platform',
      description:
        'Our system ensures safe communication and transactions between customers and trusted workers.',
      icon: <FaShieldAlt className="text-green-600 dark:text-green-400" />,
      points: [
       
        'ID-verified profiles',
      ],
      stat: { value: '100%', label: 'Secure Payments' },
    },
    {
      id: 3,
      img: Aimg3,
      title: 'Convenient Hiring',
      description:
        'Hire the right worker easily without wasting time searching offline. Quick, simple, and efficient.',
      icon: <FaClock className="text-purple-600 dark:text-purple-400" />,
      points: [
        'Hire in under 5 minutes',
        'Instant booking & scheduling',
        'Free cancellation up to 24h',
      ],
      stat: { value: '24/7', label: 'Support' },
    },
  ];


  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);


  const Stats = [
    { icon: <FaUsers />, value: '10,000+', label: 'Happy Customers', color: 'text-blue-600 dark:text-blue-400' },
    { icon: <FaHandshake />, value: '5,000+', label: 'Trusted Workers', color: 'text-green-600 dark:text-green-400' },
    { icon: <FaAward />, value: '4.9/5', label: 'Average Rating', color: 'text-yellow-500 dark:text-yellow-400' },
    { icon: <FaHeadset />, value: '24/7', label: 'Customer Support', color: 'text-purple-600 dark:text-purple-400' },
  ];

  const navigate=useNavigate();

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-12 sm:pt-16 lg:pt-20 px-4 sm:px-6 
                 bg-white dark:bg-gray-900"
    >
    
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full 
                      bg-blue-400/10 dark:bg-blue-500/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full 
                      bg-purple-400/10 dark:bg-purple-500/5 blur-3xl" />

      <div className="relative container mx-auto max-w-7xl">
        {/* ─── HEADER ─── */}
        <div
          className={`text-center mb-10 sm:mb-14 transition-all duration-700
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <span className="text-sm font-medium text-blue-600 dark:text-purple-400 uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mt-2">
            About <span className="text-blue-600 dark:text-purple-400">Us</span>
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            We connect customers with trusted professionals, making hiring simple, secure, and reliable.
          </p>

          {/* 🏅 Trust badges */}
          <div className="mt-5 flex flex-wrap justify-center items-center gap-x-6 gap-y-2 
                          text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            <span className="inline-flex items-center gap-1.5">
              <FaStar className="text-yellow-400" /> 4.9/5 rating
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaCheckCircle className="text-green-500" /> 10,000+ customers
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaShieldAlt className="text-blue-500" /> Verified & insured
            </span>
          </div>
        </div>

        {/* ─── CARDS ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {AboutData.map((data, i) => (
            <div
              key={data.id}
              style={{ transitionDelay: `${i * 120}ms` }}
              className={`group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden 
                          shadow-md hover:shadow-xl transition-all duration-500 
                          hover:-translate-y-2 border border-gray-100 dark:border-gray-700
                          flex flex-col
                          ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              {/* Image + stat badge */}
              <div className="relative overflow-hidden h-48 sm:h-56">
                <img
                  src={data.img}
                  alt={data.title}
                  className="w-full h-full object-cover transition-transform duration-500 
                             group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent 
                                opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full 
                                bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm 
                                text-xs font-semibold text-gray-800 dark:text-white shadow">
                  {data.stat.value} {data.stat.label}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{data.icon}</span>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">
                    {data.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 
                              leading-relaxed mb-4">
                  {data.description}
                </p>

           
                <ul className="space-y-2 mb-5">
                  {data.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 
                                             text-sm text-gray-600 dark:text-gray-400">
                      <FaCheckCircle className="text-green-500 mt-0.5 shrink-0 text-xs" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

       
               
              </div>
            </div>
          ))}
        </div>

        {/* ─── STATS BAR ─── */}
        <div
          className={`mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 
                      transition-all duration-700 delay-300
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          {Stats.map((s, i) => (
            <div
              key={i}
              className="text-center p-5 rounded-xl bg-gray-50 dark:bg-gray-800/50 
                         border border-gray-100 dark:border-gray-700 
                         hover:border-blue-300 dark:hover:border-purple-500/50 
                         hover:shadow-md transition-all duration-300"
            >
              <div className={`text-2xl sm:text-3xl mb-2 flex justify-center ${s.color}`}>
                {s.icon}
              </div>
              <div className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
                {s.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>

       
        <div
          className={`my-14 sm:my-20 p-6 sm:p-8 rounded-2xl 
                      bg-gradient-to-r from-blue-50 to-purple-50 
                      dark:from-gray-800 dark:to-gray-800/70
                      border border-blue-100 dark:border-gray-700
                      transition-all duration-700 delay-500
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <FaQuoteLeft className="text-3xl sm:text-4xl text-blue-500 dark:text-purple-400 shrink-0" />
            <div className="flex-1 text-center md:text-left">
              <p className="text-gray-700 dark:text-gray-200 text-sm sm:text-base italic leading-relaxed">
                "Our mission is to make hiring effortless and trustworthy for everyone — 
                whether you're a homeowner finding a plumber or a business scaling your team."
              </p>
              <p className="mt-3 text-xs sm:text-sm font-semibold text-gray-500 dark:text-gray-400">
                — The Team Behind the Platform
              </p>
            </div>
            <a
                onClick={()=>navigate('/register')}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl 
                         bg-blue-600 hover:bg-blue-700 dark:bg-purple-600 dark:hover:bg-purple-700
                         text-white text-sm font-semibold 
                         shadow-md hover:shadow-lg transition-all duration-300
                         hover:-translate-y-0.5"
            >
              Get Started <FaArrowRight className="text-xs" />
            </a>
          </div>
        </div>
      </div>
      <Footer/>
    </section>
  );
}

export default AboutUs;