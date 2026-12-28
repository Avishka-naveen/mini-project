import React, { useContext, useEffect } from 'react'
import logo from '../../assets/logo.png'
import { FaUserCircle, FaBell, FaBars, FaTimes } from "react-icons/fa";
import { useLocation, useNavigate } from 'react-router-dom';
import ToggleBtn from './ToggleBtn';
import ProfileCard from './ProfileCard';
import { useState } from 'react';
import { AppContext } from '../../Context/Appcontext';
import axios from 'axios';
import { RxDashboard } from "react-icons/rx";
import NotificationBar from './NotificationBar';

function NavBar() {

    const location = useLocation();
    const navigate = useNavigate();

    const { currentCustomerData, currentWorkerData, setcurrentWorkerData, backendUrl, fetchCustomerNotifications, customerNotifications } = useContext(AppContext);
    const { isLogged } = useContext(AppContext);

    const hiddenUserIcon = location.pathname === '/register' || location.pathname === '/';
    const hiddenSignInButton = location.pathname === '/';
    const hiddenLinks = location.pathname === '/';
    const hiddenBecomeWorker = location.pathname === '/';
    const hiddenGoToDashbord = location.pathname === '/';

    const [openProfileCard, setOpenProfileCard] = useState(false);
    const [openNotificationBar, setOpenNotificationBar] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    // Close mobile menu when route changes
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    const handleGetWorkerData = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.get(`${backendUrl}/api/worker/getCurrentWorkerData`, { withCredentials: true });
            console.log("Server Response:", response.data);
            if (response.data.success) {
                setcurrentWorkerData(response.data.worker);
                navigate("/worker/dashbord/workerReservation");
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    const fetchWorkerData = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/worker/getCurrentWorkerData');
            if (response.data.success) {
                setcurrentWorkerData(response.data.worker);
            } else {
                setcurrentWorkerData(null);
            }
        } catch (error) {
            console.error("Failed to fetch worker data on refresh:", error);
            setcurrentWorkerData(null);
        }
    };

    const handleSeenMsg = async () => {
        try {
            const response = await axios.post(
                backendUrl + '/api/customer/readNotifications',
                {},
                { withCredentials: true }
            );
            if (response.data.success) {
                await fetchCustomerNotifications();
            }
        } catch (error) {
            console.error("Failed to mark notifications as read:", error);
        }
    };

    const unseenCount = customerNotifications.filter(
        (notification) => !notification.isRead
    ).length;

    const handleServiceClick = () => {
        setMobileMenuOpen(false);
        scrollToSection("services");
    };

    const handleNavigate = (path) => {
        setMobileMenuOpen(false);
        navigate(path);
    };

    return (
        <>
        <div className={`${location.pathname !== "/" ? "bg-gray-100 dark:bg-[#0f172a]" : ""} border-b-3 px-3 py-3 border-blue-600 dark:border-purple-600 flex items-center justify-between text-black dark:text-white relative`}>

            {/* Logo */}
            <div className='flex items-center gap-2 justify-center '>
                <img src={logo} alt='logo' className='w-12 h-12 sm:w-15 sm:h-15 lg:w-18 lg:h-15' />
                <h1 className='font-bold sm:text-3xl text-sms text-blue-600 dark:text-purple-500'>
                    <span className='sm:text-4xl text-xl text-orange-500 dark:text-orange-400'>Q</span>uick<span className='sm:text-4xl text-xl text-orange-500 dark:text-orange-400'>H</span>ire
                </h1>
            </div>

            <div className='flex items-center justify-center lg:gap-6 gap-1'>

                {/* Desktop links section */}
                {
                    hiddenLinks && (
                        <div className="hidden lg:flex items-center justify-center gap-6 text-lg">
                            <ul className='flex items-center justify-center gap-6 text-lg'>
                                <li onClick={() => scrollToSection("services")}
                                    className='cursor-pointer hover:text-blue-600 dark:hover:text-purple-600 duration-300'>
                                    Services
                                </li>
                                <li onClick={() => navigate("/aboutUs")}
                                    className='cursor-pointer hover:text-blue-600 dark:hover:text-purple-600 duration-300'>
                                    About Us
                                </li>
                                <li onClick={() => navigate("/userGuide")}
                                    className='cursor-pointer hover:text-blue-600 dark:hover:text-purple-600 duration-300'>
                                    UserGuide
                                </li>
                            </ul>
                        </div>
                    )
                }

                {/* user icon section */}
                {!hiddenUserIcon && (
                    <div className="relative inline-block">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setOpenProfileCard(!openProfileCard)}>
                            {!openProfileCard && currentCustomerData?.customerName && (
                                <div className='uppercase bg-gradient-to-br from-blue-500 to-purple-600 dark:from-purple-600 dark:to-blue-700 rounded-full sm:w-13 w-8 sm:h-13 h-8 flex items-center justify-center font-light sm:text-2xl text-sm gap-1 text-white'>
                                    <h1>
                                        {currentCustomerData.customerName.split(' ')[0][0]}
                                        {currentCustomerData.customerName.split(' ')[1]?.[0]}
                                    </h1>
                                </div>
                            )}
                            <div className='flex items-center gap-1 '>
                                <p className=" hidden sm:block capitalize">Hi <span className=' dark:text-purple-600 text-blue-600'>{currentCustomerData.customerName}</span> !</p>
                            </div>
                        </div>

                        {openProfileCard && (
                            <div onClick={() => setOpenProfileCard(false)} className='fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 animate-fade-in'>
                                <ProfileCard />
                            </div>
                        )}
                    </div>
                )}

                {/* become worker button section */}
                {isLogged && !hiddenGoToDashbord && (
                    <div className="flex gap-4 items-center">
                        <div
                            onClick={() => {
                                setOpenNotificationBar(true);
                                handleSeenMsg();
                                fetchCustomerNotifications();
                            }}
                            className='relative text-2xl text-gray-600 cursor-pointer hover:text-blue-600 dark:hover:text-purple-600 duration-300'
                        >
                            <FaBell />
                            {unseenCount > 0 && (
                                <span className="absolute -top-2 -right-2 flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-bold rounded-full">
                                    {unseenCount > 99 ? "99+" : unseenCount}
                                </span>
                            )}
                        </div>

                        {currentCustomerData.role === "worker" ? (
                            <button
                                onClick={handleGetWorkerData}
                                className="bg-green-600 hover:bg-green-800 scale-[0.8] sm:scale-[1] cursor-pointer text-white text-sm p-2 rounded-md"
                            >
                                <p className="sm:hidden block"><RxDashboard /></p>
                                <p className="hidden sm:block">Go to Dashbord</p>
                            </button>
                        ) : (
                            <div>
                                {!hiddenBecomeWorker && (
                                    <button
                                        onClick={() => navigate("/customer/verifyOtp")}
                                        className="bg-blue-600 dark:bg-purple-600 scale-[0.8] sm:scale-[1] cursor-pointer text-white text-sm p-2 rounded-md sm:mx-2 mx-0"
                                    >
                                        Become Worker
                                    </button>
                                )}
                            </div>
                        )}

                        {openNotificationBar && (
                            <div className="fixed inset-0 z-50 animate-fade-in">
                                <div className="absolute inset-0 bg-black/40" onClick={() => setOpenNotificationBar(false)} />
                                <div className="absolute right-0 top-0 h-full w-[350px] max-w-[85vw] bg-white dark:bg-gray-900 shadow-xl animate-slide-in flex flex-col overflow-hidden">
                                    <NotificationBar unseenCount={unseenCount} handleSeenMsg={handleSeenMsg} setOpenNotificationBar={setOpenNotificationBar} />
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* toggle button section */}
                <div className='flex items-center justify-center gap-2 bg-gray-200 dark:bg-[#1e1e1e] hover:bg-gray-500 lg:p-1 duration-300 rounded-full'>
                    <ToggleBtn />
                </div>

                {/* sign up button section */}
                {hiddenSignInButton && (
                    <div className='px-2 sm:px-4 py-2'>
                        <button onClick={() => navigate('/register')} className="px-3 py-1.5 text-sm sm:px-4 sm:py-2 sm:text-base lg:px-5 lg:py-2 lg:text-lg bg-blue-700 dark:bg-purple-600 hover:dark:bg-purple-500 hover:bg-blue-500 font-semibold text-white rounded whitespace-nowrap transition-all duration-300">
                            Sign In
                        </button>
                    </div>
                )}

                {/* Mobile hamburger button — only when links are visible */}
                {hiddenLinks && (
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="lg:hidden text-2xl p-2 text-blue-600 dark:text-purple-500 hover:text-blue-800 dark:hover:text-purple-300 transition-colors"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                )}
            </div>
        </div>

        {/* Mobile horizontal bar  */}
        {hiddenLinks && mobileMenuOpen && (
            <div className="lg:hidden w-full bg-white dark:bg-[#0f172a]  shadow-md animate-fade-in">
                <ul className="flex items-center justify-around px-2 py-3 text-sm sm:text-base font-medium text-black dark:text-white">
                    <li
                        onClick={handleServiceClick}
                        className="cursor-pointer px-2 py-1 rounded-md hover:text-blue-600 dark:hover:text-purple-400 hover:bg-blue-50 dark:hover:bg-purple-900/30 transition-colors"
                    >
                        Services
                    </li>
                    <li
                        onClick={() => handleNavigate("/aboutUs")}
                        className="cursor-pointer px-2 py-1 rounded-md hover:text-blue-600 dark:hover:text-purple-400 hover:bg-blue-50 dark:hover:bg-purple-900/30 transition-colors"
                    >
                        About Us
                    </li>
                    <li
                        onClick={() => handleNavigate("/userGuide")}
                        className="cursor-pointer px-2 py-1 rounded-md hover:text-blue-600 dark:hover:text-purple-400 hover:bg-blue-50 dark:hover:bg-purple-900/30 transition-colors"
                    >
                        UserGuide
                    </li>
                </ul>
            </div>
        )}
        </>
    )
}

export default NavBar