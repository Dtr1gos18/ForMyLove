import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import FlipCard from "@/components/FlipCard";
import FunQuiz from "@/components/FunQuiz";
import MatchingGame from "@/components/MatchingGame";
import SurpriseExam from "@/components/SurpriseExam";
import StickyNotes from "@/components/StickyNotes";

const flipCards = [
  { front: "Nuestro primer día juntos", back: "/src/assets/dayOne.jpeg", emoji: "🥰" },
  { front: "Primer pueblo juntos", back: "/src/assets/firstTownTogether.jpeg", emoji: "🏞️" },
  { front: "El día más especial", back: "/src/assets/bestDay.jpeg", emoji: "👩🏻‍🤝‍🧑🏻" },
  { front: "El mejor lugar", back: "/src/assets/bestSiteDinner.jpeg", emoji: "🍽️" },
  { front: "La foto más cute", back: "/src/assets/veryCute.jpeg", emoji: "😻" },
  { front: "Más aventuras a pueblos", back: "/src/assets/moreTownTogether.jpeg", emoji: "🛵" },
];

const emojis = ["💜", "🔥", "🌟", "🎯", "📚", "🦋"];

const Index = () => {
  const [entered, setEntered] = useState(false);
  const quizRef = useRef(null);
  const quizInView = useInView(quizRef, { once: true });
  const matchRef = useRef(null);
  const matchInView = useInView(matchRef, { once: true });
  const examRef = useRef(null);
  const examInView = useInView(examRef, { once: true });
  const notesRef = useRef(null);
  const notesInView = useInView(notesRef, { once: true });
  const finalRef = useRef(null);
  const finalInView = useInView(finalRef, { once: true });

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Cover Section */}
      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.section
            key="cover"
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex flex-col items-center justify-center px-6 text-center gap-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="text-7xl"
            >
              💜
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-display text-4xl font-extrabold text-foreground leading-tight"
            >
              Hey, tú.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="font-body text-lg text-muted-foreground max-w-xs"
            >
              Sí, tú. Tengo algo que enseñarte. No es cursi, lo prometo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setEntered(true)}
                className="brutal-button text-lg"
              >
                Vamos a ver →
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="text-xs text-muted-foreground font-body"
            >
              (bueno, quizás un poquito cursi)
            </motion.div>
          </motion.section>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* Header */}
            <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm border-b-2 border-foreground py-3 px-4">
              <div className="flex items-center justify-between max-w-md mx-auto">
                <span className="font-display font-bold text-foreground text-sm">💜 Para mi capilucha favorita</span>
                <div className="flex gap-1">
                  {emojis.map((e, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="text-xs"
                    >
                      {e}
                    </motion.span>
                  ))}
                </div>
              </div>
            </header>

            <main className="max-w-md mx-auto px-4 py-8 space-y-12">
              {/* Intro */}
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-center space-y-3"
              >
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Razones por las que molas 🤘
                </h2>
                <p className="text-sm text-muted-foreground font-body">
                  Toca las tarjetas para descubrirlas
                </p>
              </motion.section>

              {/* Flip Cards Grid */}
              <section className="grid grid-cols-2 gap-4">
                {flipCards.map((card, i) => (
                  <FlipCard
                    key={i}
                    front={card.front}
                    back={card.back}
                    emoji={card.emoji}
                    index={i}
                  />
                ))}
              </section>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-0.5 bg-foreground" />
                <span className="text-xl">🎮</span>
                <div className="flex-1 h-0.5 bg-foreground" />
              </div>

              {/* Quiz Section */}
              <section ref={quizRef}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={quizInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <div className="text-center space-y-2">
                    <h2 className="font-display text-2xl font-bold text-foreground">
                      ¿Me conoces de verdad? 🤔
                    </h2>
                    <p className="text-sm text-muted-foreground font-body">
                      Veamos cuánto sabes...
                    </p>
                  </div>
                  <FunQuiz />
                </motion.div>
              </section>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-0.5 bg-foreground" />
                <span className="text-xl">✏️</span>
                <div className="flex-1 h-0.5 bg-foreground" />
              </div>

              {/* Matching Game */}
              <section ref={matchRef}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={matchInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <MatchingGame />
                </motion.div>
              </section>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-0.5 bg-foreground" />
                <span className="text-xl">📝</span>
                <div className="flex-1 h-0.5 bg-foreground" />
              </div>

              {/* Surprise Exam */}
              <section ref={examRef}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={examInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <SurpriseExam />
                </motion.div>
              </section>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-0.5 bg-foreground" />
                <span className="text-xl">📒</span>
                <div className="flex-1 h-0.5 bg-foreground" />
              </div>

              {/* Sticky Notes */}
              <section ref={notesRef}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={notesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <StickyNotes />
                </motion.div>
              </section>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-0.5 bg-foreground" />
                <span className="text-xl">💜</span>
                <div className="flex-1 h-0.5 bg-foreground" />
              </div>

              {/* Final Message */}
              <section ref={finalRef}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={finalInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, type: "spring" }}
                  className="brutal-card bg-secondary p-6 text-center space-y-4"
                >
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="text-4xl inline-block"
                  >
                    🤙
                  </motion.span>
                  <h2 className="font-display text-xl font-bold text-secondary-foreground">
                    En resumen...
                  </h2>
                   <p className="font-body text-secondary-foreground/90 text-sm leading-relaxed">
                     No soy de palabras bonitas ni de cartas largas. Pero sí sé que contigo todo es más divertido, más random, y mucho mejor. Gracias por ser mi persona favorita, profe. 💜
                   </p>
                   <div className="pt-2">
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="text-2xl"
                    >
                      💜🦋💜
                    </motion.div>
                  </div>
                </motion.div>
              </section>

              {/* Footer */}
              <footer className="text-center py-6">
                <p className="text-xs text-muted-foreground font-body">
                  Hecho con código y algo de cariño 💻
                </p>
              </footer>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
