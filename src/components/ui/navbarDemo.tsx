// "use client";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import Image from "next/image";
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

// interface UserProfile {
//   name?: string;
//   avatar?: string;
// }

// interface NavbarProps {
//   isLoggedIn: boolean;
//   userProfile: UserProfile | null;
//   onLogout: () => void;
// }

// export function NavbarDemo() {
//   const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
//   const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
//   const router = useRouter();

//   useEffect(() => {
//     const checkAuth = () => {
//       const token = localStorage.getItem("token");
//       const userData = localStorage.getItem("userData");

//       if (token) {
//         setIsLoggedIn(true);
//         if (userData) {
//           try {
//             setUserProfile(JSON.parse(userData));
//           } catch (error) {
//             console.error("Error parsing user data:", error);
//           }
//         }
//       } else {
//         setIsLoggedIn(false);
//         setUserProfile(null);
//       }
//     };

//     checkAuth();


//     window.addEventListener("auth-change", checkAuth);
//     return () => {
//       window.removeEventListener("auth-change", checkAuth);
//     };
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("userData");
//     window.dispatchEvent(new CustomEvent("auth-change")); 
//     router.push("/login");
//   };

//   return (
//     <div className="relative w-full">
//       <Navbar
//         isLoggedIn={isLoggedIn}
//         userProfile={userProfile}
//         onLogout={handleLogout}
//       />
//     </div>
//   );
// }

// function Navbar({ isLoggedIn, userProfile, onLogout }: NavbarProps) {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [showProfileOptions, setShowProfileOptions] = useState(false);
//   const router = useRouter();

//   const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
//   const closeMobileMenu = () => setIsMobileMenuOpen(false);
//   const toggleProfileOptions = () =>
//     setShowProfileOptions(!showProfileOptions);


//   const handleProtectedNav = (path: string, isPublic: boolean = false) => {
//     if (isPublic || isLoggedIn) {
//       router.push(path);
//     } else {
//       router.push("/login");
//     }
//   };

//   return (
//     <>
//       <nav className="backdrop-blur-lg bg-black/60 text-white shadow-xl fixed top-0 left-0 right-0 z-50 border-b border-gray-700/30">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-16">

//             <Link href="/" className="flex items-center space-x-2 group">
//               <span className="text-3xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent tracking-wide">
//                BodyGearHub
//               </span>
//             </Link>


//             <div className="hidden md:flex items-center space-x-6">
//               {["Home", "About", "Blog", "Products"].map((item, idx) => {
//                 const path = item === "Home" ? "/" : `/${item.toLowerCase()}`;
//                 const isPublic = item === "Home"; 

//                 return (
//                   <button
//                     key={idx}
//                     onClick={() => handleProtectedNav(path, isPublic)}
//                     className="px-4 py-2 rounded-full transition-all duration-300 hover:bg-gradient-to-r hover:from-yellow-400/20 hover:to-orange-500/20 hover:text-yellow-400"
//                   >
//                     {item}
//                   </button>
//                 );
//               })}
//             </div>


//             <div className="hidden md:flex items-center space-x-6 relative">
//               {isLoggedIn ? (
//                 <div className="flex items-center space-x-3">
//                   <button
//                     onClick={toggleProfileOptions}
//                     className="flex items-center space-x-2 focus:outline-none"
//                   >
//                     {userProfile?.avatar ? (
//                       <Image
//                         src={userProfile.avatar}
//                         alt="Profile"
//                         width={32}
//                         height={32}
//                         className="w-8 h-8 rounded-full border border-yellow-400"
//                       />
//                     ) : (
//                       <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center text-black font-bold">
//                         {userProfile?.name?.charAt(0).toUpperCase() || "U"}
//                       </div>
//                     )}
//                     <span className="font-semibold">
//                       {userProfile?.name || "User"}
//                     </span>
//                   </button>

//                   {showProfileOptions && (
//                     <div className="absolute right-0 top-14 flex flex-col space-y-2 bg-gray-900 border border-yellow-700/40 rounded-xl shadow-lg p-3 w-40 animate-fade-in">
//                       <Link
//                         href="/profile"
//                         className="px-3 py-2 rounded-lg text-sm bg-yellow-500/10 hover:bg-yellow-500/30 transition"
//                       >
//                         View Profile
//                       </Link>
//                       {/* <Link
//                         href="/admin"
//                         className="px-3 py-2 rounded-lg text-sm bg-yellow-500/10 hover:bg-yellow-500/30 transition"
//                       >
//                         Admin
//                       </Link> */}
//                       <button
//                         onClick={onLogout}
//                         className="px-3 py-2 rounded-lg text-sm text-red-400 bg-red-500/10 hover:bg-red-500/20 transition"
//                       >
//                         Logout
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               ) : (
//                 <div className="flex items-center space-x-4">
//                   <Link
//                     href="/login"
//                     className="px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold hover:opacity-90 transition"
//                   >
//                     Login
//                   </Link>
//                   <Link
//                     href="/registration"
//                     className="px-4 py-2 rounded-lg border border-yellow-400 text-yellow-400 font-semibold hover:bg-yellow-400 hover:text-black transition"
//                   >
//                     Register
//                   </Link>
//                 </div>
//               )}
//             </div>

//             <div className="md:hidden">
//               <button
//                 onClick={toggleMobileMenu}
//                 className="text-yellow-400 hover:text-orange-400 transition"
//               >
//                 <svg
//                   className="w-7 h-7"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   {isMobileMenuOpen ? (
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M6 18L18 6M6 6l12 12"
//                     />
//                   ) : (
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M4 6h16M4 12h16M4 18h16"
//                     />
//                   )}
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </div>


//         {isMobileMenuOpen && (
//           <div className="md:hidden bg-black/80 backdrop-blur-lg border-t border-gray-700/30 px-4 py-3 space-y-3 animate-slide-down">
//             {["Home", "About", "Blog", "Products"].map((item, idx) => {
//               const path = item === "Home" ? "/" : `/${item.toLowerCase()}`;
//               const isPublic = item === "Home";

//               return (
//                 <button
//                   key={idx}
//                   onClick={() => {
//                     handleProtectedNav(path, isPublic);
//                     closeMobileMenu();
//                   }}
//                   className="block w-full text-left px-4 py-2 rounded-lg hover:bg-yellow-500/20 transition"
//                 >
//                   {item}
//                 </button>
//               );
//             })}


//             <Link
//               href="/cart"
//               onClick={closeMobileMenu}
//               className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-yellow-500/20 transition"
//             >
//               <ShoppingCartIcon className="text-yellow-400" />
//               <span>Cart</span>
//             </Link>


//             {isLoggedIn ? (
//               <div className="flex flex-col space-y-2">
//                 <Link
//                   href="/profile"
//                   onClick={closeMobileMenu}
//                   className="block px-4 py-2 rounded-lg hover:bg-yellow-500/20 transition"
//                 >
//                   View Profile
//                 </Link>
//                 <Link
//                   href="/admin"
//                   onClick={closeMobileMenu}
//                   className="block px-4 py-2 rounded-lg hover:bg-yellow-500/20 transition"
//                 >
//                   Admin
//                 </Link>
//                 <button
//                   onClick={() => {
//                     onLogout();
//                     closeMobileMenu();
//                   }}
//                   className="w-full text-left px-4 py-2 text-red-400 rounded-lg hover:bg-red-500/20 transition"
//                 >
//                   Logout
//                 </button>
//               </div>
//             ) : (
//               <div className="flex flex-col space-y-2">
//                 <Link
//                   href="/login"
//                   onClick={closeMobileMenu}
//                   className="block px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold"
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   href="/registration"
//                   onClick={closeMobileMenu}
//                   className="block px-4 py-2 rounded-lg border border-yellow-400 text-yellow-400 font-semibold hover:bg-yellow-400 hover:text-black transition"
//                 >
//                   Register
//                 </Link>
//               </div>
//             )}
//           </div>
//         )}
//       </nav>

//       <div className="h-16"></div>
//     </>
//   );
// }




"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

interface UserProfile {
  name?: string;

  id?: number;
  profile_pic?: string | null;
}

interface NavbarProps {
  isLoggedIn: boolean;
  userProfile: UserProfile | null;
  onLogout: () => void;
}

export function NavbarDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const userData = localStorage.getItem("userData");

      if (token) {
        setIsLoggedIn(true);
        if (userData) {
          try {
            setUserProfile(JSON.parse(userData));
          } catch (error) {
            console.error("Error parsing user data:", error);
          }
        }
      } else {
        setIsLoggedIn(false);
        setUserProfile(null);
      }
    };

    checkAuth();


    window.addEventListener("auth-change", checkAuth);
    return () => {
      window.removeEventListener("auth-change", checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    window.dispatchEvent(new CustomEvent("auth-change"));
    router.push("/login");
  };

  return (
    <div className="relative w-full">
      <Navbar
        isLoggedIn={isLoggedIn}
        userProfile={userProfile}
        onLogout={handleLogout}
      />
    </div>
  );
}

function Navbar({ isLoggedIn, userProfile, onLogout }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileOptions, setShowProfileOptions] = useState(false);
  const router = useRouter();

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const toggleProfileOptions = () =>
    setShowProfileOptions(!showProfileOptions);


  const handleProtectedNav = (path: string, isPublic: boolean = false) => {
    if (isPublic || isLoggedIn) {
      router.push(path);
    } else {
      router.push("/login");
    }
  };

  return (
    <>
      <nav className="backdrop-blur-lg bg-black/60 text-white shadow-xl fixed top-0 left-0 right-0 z-50 border-b border-gray-700/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            <Link href="/" className="flex items-center space-x-2 group">
              <span className="text-3xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent tracking-wide">
                BodyGearHub
              </span>
            </Link>


            <div className="hidden md:flex items-center space-x-6">
              {["Home", "About", "Blog", "Products"].map((item, idx) => {
                const path = item === "Home" ? "/" : `/${item.toLowerCase()}`;
                const isPublic = item === "Home";

                return (
                  <button
                    key={idx}
                    onClick={() => handleProtectedNav(path, isPublic)}
                    className="px-4 py-2 rounded-full transition-all duration-300 hover:bg-gradient-to-r hover:from-yellow-400/20 hover:to-orange-500/20 hover:text-yellow-400"
                  >
                    {item}
                  </button>
                );
              })}
            </div>


            <div className="hidden md:flex items-center space-x-6 relative">
              {isLoggedIn ? (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={toggleProfileOptions}
                    className="flex items-center space-x-2 focus:outline-none"
                  >
                    {userProfile?.profile_pic ? (
                      <Image
                        src={userProfile.profile_pic }
                        alt="Profile"
                        width={32}
                        height={32}
                        className="w-8 h-8 rounded-full border border-yellow-400"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center text-black font-bold">
                        {userProfile?.name?.charAt(0).toUpperCase() || "U"}
                      </div>
                    )}

                    <span className="font-semibold">
                      {userProfile?.name || "User"}
                    </span>
                  </button>

                  {showProfileOptions && (
                    <div className="absolute right-0 top-14 flex flex-col space-y-2 bg-gray-900 border border-yellow-700/40 rounded-xl shadow-lg p-3 w-40 animate-fade-in">
                      <Link
                        href="/profile"
                        className="px-3 py-2 rounded-lg text-sm bg-yellow-500/10 hover:bg-yellow-500/30 transition"
                      >
                        View Profile
                      </Link>
                      {/* <Link
                        href="/admin"
                        className="px-3 py-2 rounded-lg text-sm bg-yellow-500/10 hover:bg-yellow-500/30 transition"
                      >
                        Admin
                      </Link> */}
                      <button
                        onClick={onLogout}
                        className="px-3 py-2 rounded-lg text-sm text-red-400 bg-red-500/10 hover:bg-red-500/20 transition"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    href="/login"
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold hover:opacity-90 transition"
                  >
                    Login
                  </Link>
                  <Link
                    href="/registration"
                    className="px-4 py-2 rounded-lg border border-yellow-400 text-yellow-400 font-semibold hover:bg-yellow-400 hover:text-black transition"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="text-yellow-400 hover:text-orange-400 transition"
              >
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>


        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/80 backdrop-blur-lg border-t border-gray-700/30 px-4 py-3 space-y-3 animate-slide-down">
            {["Home", "About", "Blog", "Products"].map((item, idx) => {
              const path = item === "Home" ? "/" : `/${item.toLowerCase()}`;
              const isPublic = item === "Home";

              return (
                <button
                  key={idx}
                  onClick={() => {
                    handleProtectedNav(path, isPublic);
                    closeMobileMenu();
                  }}
                  className="block w-full text-left px-4 py-2 rounded-lg hover:bg-yellow-500/20 transition"
                >
                  {item}
                </button>
              );
            })}


            <Link
              href="/cart"
              onClick={closeMobileMenu}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-yellow-500/20 transition"
            >
              <ShoppingCartIcon className="text-yellow-400" />
              <span>Cart</span>
            </Link>


            {isLoggedIn ? (
              <div className="flex flex-col space-y-2">
                <Link
                  href="/profile"
                  onClick={closeMobileMenu}
                  className="block px-4 py-2 rounded-lg hover:bg-yellow-500/20 transition"
                >
                  View Profile
                </Link>
                <Link
                  href="/admin"
                  onClick={closeMobileMenu}
                  className="block px-4 py-2 rounded-lg hover:bg-yellow-500/20 transition"
                >
                  Admin
                </Link>
                <button
                  onClick={() => {
                    onLogout();
                    closeMobileMenu();
                  }}
                  className="w-full text-left px-4 py-2 text-red-400 rounded-lg hover:bg-red-500/20 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-2">
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className="block px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold"
                >
                  Login
                </Link>
                <Link
                  href="/registration"
                  onClick={closeMobileMenu}
                  className="block px-4 py-2 rounded-lg border border-yellow-400 text-yellow-400 font-semibold hover:bg-yellow-400 hover:text-black transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>

      <div className="h-16"></div>
    </>
  );
}

