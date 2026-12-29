import React, { useState } from "react";
import {
  FaUser,
  FaBriefcase,
  FaSearch,
  FaStar,
  FaQuestionCircle,
  FaUserPlus,
  FaSignInAlt,
  FaCalendarCheck,
  FaTools,
  FaComments,
  FaArrowRight,
  FaBookOpen,
  FaHeadset,
  FaChevronDown
} from "react-icons/fa";
import ContactSupport from "../Components/customer/contactSupport";

function UserGuide() {

  const [openFAQ, setOpenFAQ] = useState(null);
  const [supportModelVisible, setSupportModelVisible] = useState(false)

  const sections = [
    {
      id: "getting-started",
      title: "Getting Started",
      description: "Learn how to start using QuickHire.",
      icon: <FaUserPlus />,
      steps: [
        {
          title: "Create an Account",
          description:
            "Visit QuickHire and register as a Customer or Worker by providing the required information."
        },
        {
          title: "Login to QuickHire",
          description:
            "Enter your registered email and password to access your account."
        },
        {
          title: "Complete Your Profile",
          description:
            "Update your profile information to help other users identify and connect with you."
        }
      ]
    },
    {
      id: "customer-guide",
      title: "Customer Guide",
      description: "Learn how to find and hire suitable workers.",
      icon: <FaUser />,
      steps: [
        {
          title: "Browse Workers",
          description:
            "Explore available workers and their services based on your requirements."
        },
        {
          title: "View Worker Profiles",
          description:
            "Check worker details, service information, ratings and reviews."
        },
        {
          title: "Hire a Worker",
          description:
            "Select a suitable worker and follow the available hiring or booking process."
        },
        {
          title: "Review and Rate",
          description:
            "After receiving a service, share your experience through reviews and ratings if available."
        }
      ]
    },
    {
      id: "worker-guide",
      title: "Worker Guide",
      description: "Learn how to manage your worker account.",
      icon: <FaBriefcase />,
      steps: [
        {
          title: "Manage Your Profile",
          description:
            "Keep your personal information and professional details up to date."
        },
        {
          title: "Manage Your Services",
          description:
            "Add and update the services you provide so customers can find them."
        },
        {
          title: "Manage Customer Requests",
          description:
            "Check incoming customer requests and manage them through your dashboard."
        },
        {
          title: "Maintain Your Reputation",
          description:
            "Provide quality services and maintain positive customer relationships."
        }
      ]
    }
  ];

  const faqs = [
    {
      question: "How can I create a QuickHire account?",
      answer:
        "Open the QuickHire website, select the registration option, enter the required details and create your account."
    },
    {
      question: "How can I find a worker?",
      answer:
        "Customers can browse the available workers, view their profiles and select a worker according to their requirements."
    },
    {
      question: "How can I become a worker?",
      answer:
        "Register for a worker account and complete your profile and service information."
    },
    {
      question: "What should I do if I experience a problem?",
      answer:
        "Contact the QuickHire support team using the support contact details provided by the application."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#1e1e1e] text-gray-800 dark:text-gray-100">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 sm:py-16 px-4 sm:px-6">

        <div className="max-w-6xl mx-auto text-center">

          <div className="flex justify-center mb-4 sm:mb-5">
            <FaBookOpen className="text-4xl sm:text-5xl" />
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold mb-3 sm:mb-4">
            QuickHire User Guide
          </h1>

          <p className="text-blue-100 max-w-2xl mx-auto text-sm sm:text-base">
            Welcome to QuickHire! Learn how to use our platform
            and discover the features available for customers and workers.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">

            <a
              href="#getting-started"
              className="bg-white text-blue-600 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-sm sm:text-base"
            >
              Get Started
            </a>

            <a
              href="#faq"
              className="border border-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-white/10 transition text-sm sm:text-base"
            >
              View FAQs
            </a>

          </div>

        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">

        <div className="text-center mb-8 sm:mb-10">

          <h2 className="text-xl sm:text-3xl font-bold mb-2 sm:mb-3">
            How to Use QuickHire
          </h2>

          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Follow these guides to understand the main features
            and use QuickHire effectively.
          </p>

        </div>

        {/* Guide Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">

          {sections.map((section) => (

            <a
              key={section.id}
              href={`#${section.id}`}
              className="bg-white dark:bg-gray-800 p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >

              <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-lg sm:text-xl mb-3 sm:mb-4">
                {section.icon}
              </div>

              <h3 className="text-base sm:text-lg font-bold mb-1 sm:mb-2">
                {section.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-3 sm:mb-4">
                {section.description}
              </p>

              <span className="text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold flex items-center gap-2">
                Read Guide <FaArrowRight />
              </span>

            </a>

          ))}

        </div>
      </section>

      {/* Guide Details */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-14">

        {sections.map((section) => (

          <div
            key={section.id}
            id={section.id}
            className="bg-white dark:bg-gray-800 rounded-2xl p-5 sm:p-8 mb-6 sm:mb-8 border border-gray-200 dark:border-gray-700 shadow-sm scroll-mt-20 sm:scroll-mt-6"
          >

            <div className="flex items-start sm:items-center gap-3 sm:gap-4 mb-5 sm:mb-7">

              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-lg sm:text-xl">
                {section.icon}
              </div>

              <div className="min-w-0">
                <h2 className="text-lg sm:text-2xl font-bold">
                  {section.title}
                </h2>

                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                  {section.description}
                </p>
              </div>

            </div>

            <div className="space-y-4 sm:space-y-6">

              {section.steps.map((step, stepIndex) => (

                <div
                  key={stepIndex}
                  className="flex gap-3 sm:gap-4"
                >

                  <div className="flex-shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs sm:text-sm">
                    {stepIndex + 1}
                  </div>

                  <div className="min-w-0">

                    <h3 className="font-semibold mb-1 text-sm sm:text-base">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      {step.description}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        ))}

      </section>

      {/* Additional Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-14">

        <h2 className="text-xl sm:text-2xl font-bold text-center mb-6 sm:mb-8">
          Explore QuickHire Features
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">

          {[
            {
              icon: <FaSearch />,
              title: "Find Workers",
              description: "Search and explore available workers."
            },
            {
              icon: <FaCalendarCheck />,
              title: "Hiring Process",
              description: "Connect with workers for your service needs."
            },
            {
              icon: <FaStar />,
              title: "Reviews & Ratings",
              description: "Share feedback about your experience."
            },
            {
              icon: <FaTools />,
              title: "Service Management",
              description: "Manage your services and professional profile."
            }
          ].map((item, index) => (

            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-5 text-center border border-gray-200 dark:border-gray-700"
            >

              <div className="text-2xl sm:text-3xl text-blue-600 dark:text-blue-400 flex justify-center mb-2 sm:mb-4">
                {item.icon}
              </div>

              <h3 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="max-w-4xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16 scroll-mt-20 sm:scroll-mt-6"
      >

        <div className="text-center mb-6 sm:mb-8">

          <FaQuestionCircle className="text-3xl sm:text-4xl text-blue-600 mx-auto mb-2 sm:mb-3" />

          <h2 className="text-xl sm:text-3xl font-bold mb-1 sm:mb-2">
            Frequently Asked Questions
          </h2>

          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Find answers to common questions about QuickHire.
          </p>

        </div>

        <div className="space-y-2 sm:space-y-3">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            >

              <button
                onClick={() =>
                  setOpenFAQ(openFAQ === index ? null : index)
                }
                className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left font-semibold hover:bg-gray-50 dark:hover:bg-gray-700/50 transition text-sm sm:text-base"
              >

                <span className="min-w-0">{faq.question}</span>

                <FaChevronDown
                  className={`flex-shrink-0 transition-transform duration-300 ${openFAQ === index ? "rotate-180" : ""
                    }`}
                />

              </button>

              {openFAQ === index && (

                <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>

              )}

            </div>

          ))}

        </div>

      </section>

      {/* Support Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 sm:px-6 py-10 sm:py-12">

        <div className="max-w-4xl mx-auto text-center">

          <FaHeadset className="text-3xl sm:text-4xl mx-auto mb-3 sm:mb-4" />

          <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">
            Need More Help?
          </h2>

          <p className="text-blue-100 text-xs sm:text-sm mb-5 sm:mb-6">
            If you need additional assistance, contact our support team.
          </p>

          <a
            onClick={()=>setSupportModelVisible(!supportModelVisible)}
            className="inline-flex items-center gap-2 cursor-pointer bg-white text-blue-600 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-sm sm:text-base"
          >
            <FaComments />
            Contact Support
          </a>

        </div>

      </section>
      {supportModelVisible && (
    
          <ContactSupport  setSupportModelVisible={setSupportModelVisible} />
     
      )}
    </div>
  );
}

export default UserGuide;