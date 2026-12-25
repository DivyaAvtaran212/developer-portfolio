
import { motion } from "motion/react";

function App() {
  return (
    <main className="min-h-screen bg-[#09090f] text-white">

      <section className="flex min-h-screen flex-col
        items-center justify-center px-6 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold sm:text-7xl"
        >
          Hello, I'm Yash Kumar.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 max-w-xl text-lg text-gray-400"
        >
          Full Stack Developer | Backend Engineering |
          Generative AI
        </motion.p>

      </section>

    </main>
  );
}

export default App;
