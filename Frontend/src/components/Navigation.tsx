


// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Menu, X, Home, Info, Users, Mail, LogIn, UserPlus, TrendingUp, LogOut } from 'lucide-react';

// interface NavigationProps {
//   user: { name: string; picture: string } | null;
//   onLoginClick: () => void;
//   onSignupClick: () => void;
//   onLogout: () => void;
// }

// const getInitialColor = (name: string) => {
//   let hash = 0;
//   for (let i = 0; i < name.length; i++) {
//     hash = name.charCodeAt(i) + ((hash << 5) - hash);
//   }
//   return `hsl(${hash % 360}, 70%, 50%)`;
// };

// const Navigation: React.FC<NavigationProps> = ({ user, onLoginClick, onSignupClick, onLogout }) => {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [showUserMenu, setShowUserMenu] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 50);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const navItems = [
//     { name: 'Home', href: '#home', icon: Home },
//     { name: 'About', href: '#about', icon: Info },
//     { name: 'Features', href: '#features', icon: TrendingUp },
//     { name: 'Team', href: '#team', icon: Users },
//     { name: 'Contact', href: '#contact', icon: Mail },
//   ];

//   const scrollToSection = (href: string) => {
//     const element = document.querySelector(href);
//     if (element) element.scrollIntoView({ behavior: 'smooth' });
//     setIsMobileMenuOpen(false);
//   };

//   return (
//     <>
//       <motion.nav
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           isScrolled ? 'glass-dark backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
//         }`}
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="flex items-center justify-between h-20">
//             <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.05 }}>
//               <div className="w-10 h-10 glass-mint rounded-xl flex items-center justify-center">
//                 <TrendingUp className="w-6 h-6 text-mint-400" />
//               </div>
//               <span className="text-2xl font-bold text-gradient-mint">FinBloom</span>
//             </motion.div>

//             <div className="hidden md:flex items-center gap-8">
//               {navItems.map((item, index) => (
//                 <motion.button
//                   key={item.name}
//                   onClick={() => scrollToSection(item.href)}
//                   className="text-navy-200 hover:text-mint-400 font-medium transition-colors duration-300 relative group"
//                   whileHover={{ scale: 1.05 }}
//                   initial={{ opacity: 0, y: -20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                 >
//                   {item.name}
//                   <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mint-400 group-hover:w-full transition-all duration-300" />
//                 </motion.button>
//               ))}
//             </div>

//             <div className="hidden md:flex items-center gap-4">
//               {!user ? (
//                 <>
//                   <motion.button
//                     onClick={onLoginClick}
//                     className="glass border border-mint-400/30 hover:border-mint-400/60 text-mint-400 hover:text-white px-6 py-2 rounded-xl font-medium transition-all duration-300 flex items-center gap-2"
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     <LogIn className="w-4 h-4" />
//                     Login
//                   </motion.button>
//                   <motion.button
//                     onClick={onSignupClick}
//                     className="glass-mint text-white px-6 py-2 rounded-xl font-medium transition-all duration-300 flex items-center gap-2"
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     <UserPlus className="w-4 h-4" />
//                     Sign Up
//                   </motion.button>
//                 </>
//               ) : (
//                 <div className="relative">
//                   <motion.div
//                     onClick={() => setShowUserMenu(!showUserMenu)}
//                     className="flex items-center gap-2 cursor-pointer"
//                     whileHover={{ scale: 1.05 }}
//                   >
//                     <div
//                       className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
//                       style={{ backgroundColor: getInitialColor(user.name) }}
//                       title={user.name}
//                     >
//                       {user.name.charAt(0).toUpperCase()}
//                     </div>
//                     <span className="text-white font-medium">
//                       {user.name.split(' ')[0]}
//                     </span>
//                   </motion.div>

//                   {showUserMenu && (
//                     <motion.div
//                       className="absolute right-0 mt-2 w-48 bg-navy-800 border border-white/10 rounded-xl shadow-lg z-50"
//                       initial={{ opacity: 0, y: -10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                     >
//                       <button
//                         onClick={onLogout}
//                         className="w-full text-left px-4 py-3 text-white hover:bg-navy-700 rounded-xl flex items-center gap-2"
//                       >
//                         <LogOut className="w-4 h-4" />
//                         Logout
//                       </button>
//                     </motion.div>
//                   )}
//                 </div>
//               )}
//             </div>

//             <motion.button
//               className="md:hidden glass w-12 h-12 rounded-xl flex items-center justify-center"
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               {isMobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
//             </motion.button>
//           </div>
//         </div>
//       </motion.nav>

//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <>
//             <motion.div
//               className="fixed inset-0 bg-navy-900/80 backdrop-blur-sm z-40 md:hidden"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setIsMobileMenuOpen(false)}
//             />
//             <motion.div
//               className="fixed top-0 right-0 h-full w-80 glass-dark backdrop-blur-xl border-l border-white/10 z-50 md:hidden"
//               initial={{ x: '100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '100%' }}
//               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
//             >
//               <div className="p-6">
//                 <div className="flex items-center justify-between mb-8">
//                   <div className="flex items-center gap-3">
//                     <div className="w-8 h-8 glass-mint rounded-lg flex items-center justify-center">
//                       <TrendingUp className="w-5 h-5 text-mint-400" />
//                     </div>
//                     <span className="text-xl font-bold text-gradient-mint">FinBloom</span>
//                   </div>
//                   <button
//                     onClick={() => setIsMobileMenuOpen(false)}
//                     className="glass w-10 h-10 rounded-lg flex items-center justify-center"
//                   >
//                     <X className="w-5 h-5 text-white" />
//                   </button>
//                 </div>

//                 <div className="space-y-4 mb-8">
//                   {navItems.map((item, index) => {
//                     const IconComponent = item.icon;
//                     return (
//                       <motion.button
//                         key={item.name}
//                         onClick={() => scrollToSection(item.href)}
//                         className="w-full glass rounded-xl p-4 flex items-center gap-4 text-white hover:text-mint-400 transition-colors duration-300"
//                         initial={{ opacity: 0, x: 50 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ duration: 0.3, delay: index * 0.1 }}
//                         whileHover={{ scale: 1.02 }}
//                       >
//                         <IconComponent className="w-5 h-5" />
//                         {item.name}
//                       </motion.button>
//                     );
//                   })}
//                 </div>

//                 <div className="space-y-4">
//                   {!user ? (
//                     <>
//                       <motion.button
//                         onClick={() => {
//                           onLoginClick();
//                           setIsMobileMenuOpen(false);
//                         }}
//                         className="w-full glass border border-mint-400/30 text-mint-400 p-4 rounded-xl font-medium flex items-center justify-center gap-3"
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.3, delay: 0.6 }}
//                         whileHover={{ scale: 1.02 }}
//                       >
//                         <LogIn className="w-5 h-5" />
//                         Login
//                       </motion.button>
//                       <motion.button
//                         onClick={() => {
//                           onSignupClick();
//                           setIsMobileMenuOpen(false);
//                         }}
//                         className="w-full glass-mint text-white p-4 rounded-xl font-medium flex items-center justify-center gap-3"
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.3, delay: 0.7 }}
//                         whileHover={{ scale: 1.02 }}
//                       >
//                         <UserPlus className="w-5 h-5" />
//                         Sign Up
//                       </motion.button>
//                     </>
//                   ) : (
//                     <motion.button
//                       onClick={() => {
//                         onLogout();
//                         setIsMobileMenuOpen(false);
//                       }}
//                       className="w-full glass border border-red-400 text-red-400 p-4 rounded-xl font-medium flex items-center justify-center gap-3"
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ duration: 0.3, delay: 0.6 }}
//                       whileHover={{ scale: 1.02 }}
//                     >
//                       <LogOut className="w-5 h-5" />
//                       Logout
//                     </motion.button>
//                   )}
//                 </div>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default Navigation;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, Info, Users, Mail, LogIn, UserPlus, TrendingUp, LogOut } from 'lucide-react';

interface NavigationProps {
  user: { name: string; picture: string } | null;
  onLoginClick: () => void;
  onSignupClick: () => void;
  onLogout: () => void;
}

const getInitialColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return `hsl(${hash % 360}, 70%, 50%)`;
};

const Navigation: React.FC<NavigationProps> = ({ user, onLoginClick, onSignupClick, onLogout }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home', icon: Home },
    { name: 'About', href: '#about', icon: Info },
    { name: 'Features', href: '#features', icon: TrendingUp },
    { name: 'Team', href: '#team', icon: Users },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass-dark backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.05 }}>
              <div className="w-10 h-10 glass-mint rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-mint-400" />
              </div>
              <span className="text-2xl font-bold text-gradient-mint">FinBloom</span>
            </motion.div>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="text-navy-200 hover:text-mint-400 font-medium transition-colors duration-300 relative group"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mint-400 group-hover:w-full transition-all duration-300" />
                </motion.button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              {!user ? (
                <>
                  <motion.button
                    onClick={onLoginClick}
                    className="glass border border-mint-400/30 hover:border-mint-400/60 text-mint-400 hover:text-white px-6 py-2 rounded-xl font-medium transition-all duration-300 flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <LogIn className="w-4 h-4" />
                    Login
                  </motion.button>
                  <motion.button
                    onClick={onSignupClick}
                    className="glass-mint text-white px-6 py-2 rounded-xl font-medium transition-all duration-300 flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <UserPlus className="w-4 h-4" />
                    Sign Up
                  </motion.button>
                </>
              ) : (
                <div className="relative">
                  <motion.div
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
                      style={{ backgroundColor: getInitialColor(user.name) }}
                      title={user.name}
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-white font-medium">
                      {user.name.split(' ')[0]}
                    </span>
                  </motion.div>

                  {showUserMenu && (
                    <motion.div
                      className="absolute right-0 mt-2 w-48 bg-navy-800 border border-white/10 rounded-xl shadow-lg z-50"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <button
                        onClick={onLogout}
                        className="w-full text-left px-4 py-3 text-white hover:bg-navy-700 rounded-xl flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </div>
              )}
            </div>

            <motion.button
              className="md:hidden glass w-12 h-12 rounded-xl flex items-center justify-center"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-navy-900/80 backdrop-blur-sm z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-80 glass-dark backdrop-blur-xl border-l border-white/10 z-50 md:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 glass-mint rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-mint-400" />
                    </div>
                    <span className="text-xl font-bold text-gradient-mint">FinBloom</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="glass w-10 h-10 rounded-lg flex items-center justify-center"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>

                <div className="space-y-4 mb-8">
                  {navItems.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <motion.button
                        key={item.name}
                        onClick={() => scrollToSection(item.href)}
                        className="w-full glass rounded-xl p-4 flex items-center gap-4 text-white hover:text-mint-400 transition-colors duration-300"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <IconComponent className="w-5 h-5" />
                        {item.name}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="space-y-4">
                  {!user ? (
                    <>
                      <motion.button
                        onClick={() => {
                          onLoginClick();
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full glass border border-mint-400/30 text-mint-400 p-4 rounded-xl font-medium flex items-center justify-center gap-3"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.6 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <LogIn className="w-5 h-5" />
                        Login
                      </motion.button>
                      <motion.button
                        onClick={() => {
                          onSignupClick();
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full glass-mint text-white p-4 rounded-xl font-medium flex items-center justify-center gap-3"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.7 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <UserPlus className="w-5 h-5" />
                        Sign Up
                      </motion.button>
                    </>
                  ) : (
                    <motion.button
                      onClick={() => {
                        onLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full glass border border-red-400 text-red-400 p-4 rounded-xl font-medium flex items-center justify-center gap-3"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <LogOut className="w-5 h-5" />
                      Logout
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;