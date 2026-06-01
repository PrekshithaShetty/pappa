import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ImageIcon, Mail } from "lucide-react";

import bg from "../photos/bg.png";
import photo1 from "../photos/photo1.jpeg";
import photo2 from "../photos/photo2.jpeg";
import photo3 from "../photos/photo3.jpeg";
import photo4 from "../photos/photo4.jpeg";
import photo5 from "../photos/photo5.jpeg";

const photos = [photo1, photo2, photo3, photo4, photo5];

export default function App() {
  const [popup, setPopup] = useState("");
  const [currentPhoto, setCurrentPhoto] = useState(0);

  const nextPhoto = () => {
    setCurrentPhoto((prev) => (prev + 1) % photos.length);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#f8f2ea] via-[#efe2d4] to-[#e2c7af] overflow-hidden relative flex items-center justify-center px-6 py-10">
  
  {/* Background Father Art */}
  <img
    src={bg}
    alt=""
    className="absolute left-0 bottom-0 h-[90vh] opacity-20 object-contain pointer-events-none select-none"
  />

      {/* Background Blur Effects */}
      <div className="absolute -top-25 -left-25 w-100 h-100 bg-[#f6d7bb] opacity-40 blur-[120px] rounded-full"></div>

      <div className="absolute -bottom-30 -right-30 w-100 h-100 bg-[#d9b79d] opacity-40 blur-[120px] rounded-full"></div>

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-6xl bg-white/40 backdrop-blur-2xl border border-white/20 rounded-[45px] shadow-[0_20px_80px_rgba(0,0,0,0.15)] p-10 md:p-16 text-center relative z-10"
      >

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold text-[#5c3d2e] mb-6 tracking-wide"
        >
          Happiest Birthday Pappa 🎂
        </motion.h1>

        <p className="text-[#7a5b4b] text-lg md:text-2xl leading-9 max-w-3xl mx-auto mb-16">
          Poppsi i will always keep bothering you.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Sweet Message */}
          <motion.div
            whileHover={{ y: -10, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setPopup("message")}
            className="cursor-pointer bg-white/50 border border-white/40 backdrop-blur-xl rounded-[35px] p-10 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <Heart
              size={50}
              className="mx-auto text-[#8c5d46] mb-5"
            />

            <h2 className="text-3xl font-bold text-[#5c3d2e]">
              Sweet Message
            </h2>

            <p className="mt-4 text-[#7a5b4b]">
              A small heartfelt note for the world's best pappa.
            </p>
          </motion.div>

          {/* Memories */}
          <motion.div
            whileHover={{ y: -10, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setPopup("photos")}
            className="cursor-pointer bg-white/50 border border-white/40 backdrop-blur-xl rounded-[35px] p-10 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <ImageIcon
              size={50}
              className="mx-auto text-[#8c5d46] mb-5"
            />

            <h2 className="text-3xl font-bold text-[#5c3d2e]">
              Memories
            </h2>

            <p className="mt-4 text-[#7a5b4b]">
              Beautiful moments filled with love and happiness.
            </p>
          </motion.div>

          {/* Love */}
          <motion.div
            whileHover={{ y: -10, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setPopup("love")}
            className="cursor-pointer bg-white/50 border border-white/40 backdrop-blur-xl rounded-[35px] p-10 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <Mail
              size={50}
              className="mx-auto text-[#8c5d46] mb-5"
            />

            <h2 className="text-3xl font-bold text-[#5c3d2e]">
              Love You Pappa
            </h2>

            <p className="mt-4 text-[#7a5b4b]">
              Words that can never fully express my gratitude.
            </p>
          </motion.div>

        </div>
      </motion.div>

      {/* Popup */}
      <AnimatePresence>

        {popup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 px-5"
          >

            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-[#fffaf5] w-full max-w-3xl rounded-[40px] p-8 md:p-12 shadow-[0_20px_80px_rgba(0,0,0,0.25)] relative"
            >

              {/* Close */}
              <button
                onClick={() => setPopup("")}
                className="absolute top-5 right-6 text-3xl text-[#6d4b3b]"
              >
                ✕
              </button>

              {/* Message Popup */}
              {popup === "message" && (
                <div className="text-center">

                  <h2 className="text-5xl font-bold text-[#5c3d2e] mb-8">
                    For My Dear Pappa ❤️
                  </h2>

                  <p className="text-[#6d5145] text-xl leading-10">
                    Thank you for handling my tantrums, hearing to most of my blah blahs. I know i have irritated you alot but thats my love language. I may keep saying u like ur sisters and their children more than me and appu but remember only i like u more than anyone amma is exception okay. Be happy dont take stress no chinte no extra help just chill but be home before 10pm. Dont ever think i will leave you i am not going anywhere especially marriage and all chance illa no forcing me or else u know now i will be earning next be careful.Lastly keep smiling .
                  </p>

                </div>
              )}

              {/* Photos Popup */}
              {popup === "photos" && (
                <div className="text-center">

                  <h2 className="text-5xl font-bold text-[#5c3d2e] mb-8">
                    Beautiful Memories 📸
                  </h2>

                  <motion.img
                    key={currentPhoto}
                    src={photos[currentPhoto]}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    onClick={nextPhoto}
                    className="w-full h-125 object-cover rounded-[30px] cursor-pointer shadow-xl"
                  />

                  <p className="mt-6 text-[#7a5b4b] text-lg">
                    Tap on the image to view next memory ❤️
                  </p>

                </div>
              )}

              {/* Love Popup */}
              {popup === "love" && (
                <div className="text-center">

                  <h2 className="text-5xl font-bold text-[#5c3d2e] mb-8">
                    Love You Pappa 🤍
                  </h2>

                  <div className="space-y-6 text-[#6d5145] text-xl leading-10">

                    <p>
                      You are the reason behind my happiness,
                      confidence, and every beautiful memory of my life.
                    </p>

                    <p>
                      Always ur bennige bidda betala.
                    </p>

                    <p className="text-3xl font-semibold pt-4">
                      Thank you for everything ❤️
                    </p>

                  </div>

                </div>
              )}

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}