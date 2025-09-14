"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FC } from "react";
import { useUserProfile } from "@/hooks/useUserProfile";

export const HeroSectionOne: FC = () => {
  const router = useRouter();
  const { authToken } = useUserProfile({ redirectToLogin: false });

  const headline =
    "Fuel your fitness journey with premium gear, supplements, and equipment".split(" ");

  const handleExploreClick = () => {
    if (authToken) {
      router.push("/products");
    } else {
      router.push("/login");
    }
  };

  return (
    <div className="relative mx-auto my-10 flex max-w-7xl flex-col items-center justify-center overflow-hidden rounded-3xl px-4 py-20 shadow-xl min-h-[500px]">
      <Image
        src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80"
        alt="Gym supplements background"
        fill
        className="object-cover rounded-3xl"
        priority
      />
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-black/70 via-black/60 to-transparent" />

      <div className="relative z-10">
        <h1 className="mx-auto max-w-4xl text-center text-3xl font-extrabold text-white md:text-5xl lg:text-7xl">
          {headline.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{
                duration: 0.3,
                delay: index * 0.1,
                ease: "easeInOut",
              }}
              className="mr-2 inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mx-auto mt-6 max-w-2xl text-center text-lg text-gray-200"
        >
          At BodyGearHub, we bring you premium gym accessories, supplements, mobility gear, and equipment—everything your body needs to train harder, recover faster, and achieve peak performance every day
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Explore products"
            className="w-full sm:w-48 rounded-lg bg-yellow-500 px-6 py-3 font-semibold text-black transition-all duration-300"
            onClick={handleExploreClick}
          >

            Shop Now
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Contact support"
            className="w-full sm:w-48 rounded-lg border border-gray-200 bg-transparent px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-gray-200 hover:text-black"
            onClick={() => router.push("/contact")}
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};
