import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Sidebar from "./components/Sidebar/Sidebar";
import Navbar from "./components/Navbar/Navbar";

import About from "./components/About/About";
import Resume from "./components/Resume/Resume";
import Portfolio from "./components/Portfolio/Portfolio";
import Contact from "./components/Contact/Contact";


export default function App() {
  const [activePage, setActivePage] = useState("about");
  
  return (
    // <div className="min-h-screen bg-(--background) text-(--text-primary) transition-colors duration-300">
    //   <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-5 lg:flex-row lg:px-8">

    //     {isDesktop ? (
    //       <>
    //         <Sidebar />
    //         <main className="flex-1 min-h-225">
    //           <Navbar activePage={activePage} setActivePage={setActivePage} />

    //           <AnimatePresence mode="wait">
    //             <motion.div
    //               key={activePage}
    //               initial={{ opacity: 0, y: 8 }}
    //               animate={{ opacity: 1, y: 0 }}
    //               exit={{ opacity: 0, y: -8 }}
    //               transition={{
    //                 duration: 0.25,
    //                 ease: "easeOut",
    //               }}
    //             >
    //               {activePage === "about" && <About />}
    //               {activePage === "resume" && <Resume />}
    //               {activePage === "portfolio" && <Portfolio />}
    //               {activePage === "contact" && <Contact />}
    //             </motion.div>
    //           </AnimatePresence>
    //         </main>
    //       </>
    //     ) : (
    //       <main className="flex-1 min-h-225">
    //         <Sidebar />
    //         <Navbar activePage={activePage} setActivePage={setActivePage} />

    //         <AnimatePresence mode="wait">
    //           <motion.div
    //             key={activePage}
    //             initial={{ opacity: 0, y: 8 }}
    //             animate={{ opacity: 1, y: 0 }}
    //             exit={{ opacity: 0, y: -8 }}
    //             transition={{
    //               duration: 0.25,
    //               ease: "easeOut",
    //             }}
    //           >
    //             {activePage === "about" && <About />}
    //             {activePage === "resume" && <Resume />}
    //             {activePage === "portfolio" && <Portfolio />}
    //             {activePage === "contact" && <Contact />}
    //           </motion.div>
    //         </AnimatePresence>
    //       </main>
    //     )}
    //   </div>
    // </div>
    <div className="min-h-screen bg-(--background)">
      <div
        className="
      mx-auto
      grid
      max-w-7xl
      gap-6
      px-4
      py-5

      lg:grid-cols-[320px_1fr]
      lg:px-8
  "
      >
        <Sidebar />

        <main>
          <Navbar activePage={activePage} setActivePage={setActivePage} />

          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
          >
            {activePage === "about" && <About />}
            {activePage === "resume" && <Resume />}
            {activePage === "portfolio" && <Portfolio />}
            {activePage === "contact" && <Contact />}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
