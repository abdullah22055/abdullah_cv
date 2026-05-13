// app/profile/page.tsx (or components/Profile.tsx)
"use client";

import { motion } from "framer-motion";

export default function Profile() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-gray-200"
      >
        <img
          src="/dp.jpg"
          alt="Muhammad Abdullah"
          className="object-cover w-full h-full"
        />
      </motion.div>
      <h1 className="text-3xl font-bold mb-4 tracking-tighter uppercase">
        Abdullah Khalid
      </h1>
      <p className="text-lg text-zinc-500 italic">
        &quot;Ensuring Defense Through Offense&quot;
      </p>
    </div>
  );
}
