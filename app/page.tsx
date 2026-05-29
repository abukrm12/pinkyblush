"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

export default function Home() {
  const services = [
    {
      id: 1,
      image: "/lashes.jpg",
      titleEn: "Eyelash Extensions",
      titleAr: "تركيب الرموش",
      descEn: "Enhance your beauty with soft and natural-looking lashes.",
      descAr: "زوّدي جمالك برموش ناعمة وطبيعية المظهر.",
    },
    {
      id: 2,
      image: "/nails.jpg",
      titleEn: "Manicure",
      titleAr: " منكير",
      descEn: "Perfectly polished nails for every occasion.",
      descAr: "أظافر لامعة وأنيقة تناسب جميع المناسبات.",
    },
    {
      id: 3,
      image: "/pedicure.jpg",
      titleEn: "Pedicure",
      titleAr: "بدكير ",
      descEn: "Relax and refresh your feet with gentle care.",
      descAr: "دلّلي قدميكِ بعناية ناعمة ومنعشة.",
    },
  ];

  return (
    <div
      className="font-sans items-center justify-items-center min-h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, #fae6e7 0%, #f5d0d3 40%, #e8b8ba 70%, #bf6065 100%)",
      }}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex justify-center mt-9"
      >
        <Image src={"/logo.png"} width={120} height={120} alt="logo" />
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="text-center mt-4"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#bf6065]">
          Pinky Blush Salon
        </h1>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#bf6065] mt-3">
          بينكى بلش صالون
        </h1>
        <p className="text-xl sm:text-2xl font-semibold text-[#d6b670] mt-4 tracking-wide">
           صالون تجميل في جدة 
        </p>
      </motion.div>

  {/* Buttons Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center gap-6 mt-12"
      >
        <a
          href="https://wa.me/966535426221"
          target="_blank"
          className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1da955] text-white font-bold py-3 px-6 rounded-full shadow-md transition-all duration-300"
        >
          <FaWhatsapp size={24} />
          WhatsApp
        </a>

        <a
          href="https://www.instagram.com/pinky_blush14?igsh=MXhscXUwN3pscGJlag%3D%3D"
          target="_blank"
          className="flex items-center gap-2 bg-linear-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] text-white font-bold py-3 px-6 rounded-full shadow-md transition-all duration-300"
        >
          <FaInstagram size={24} />
          Instagram
        </a>
      </motion.div>

      
      {/* Services Section */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-[90%] max-w-6xl mt-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative bg-white rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
            >
              <div className="relative h-80 w-full">
                <Image
                  src={service.image}
                  alt={service.titleEn}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-6">
                  <h2 className="text-2xl font-bold">{service.titleEn}</h2>
                  <h2 className="text-xl font-bold mt-1">{service.titleAr}</h2>
                  <p className="text-sm text-gray-200 mt-4">{service.descEn}</p>
                  <p className="text-sm text-gray-200 mt-1" dir="rtl">{service.descAr}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

    

      {/* Footer */}
      <footer className="text-center text-[#bf6065] text-sm p-5 mt-8">
        Made by{" "}
        <a
          href="https://wa.me/966535426221"
          target="_blank"
          className="font-semibold hover:underline"
        >
          Nada Ahmed
        </a>
      </footer>
    </div>
  );
}