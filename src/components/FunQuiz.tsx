import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  reaction: string;
}

const questions: QuizQuestion[] = [
  {
    question: "¿Cuál es mi comida favorita?",
    options: ["Maicito 🌽", "Hamburguesa 🍔", "Lasagna 🧀", "Plátano Verde 🍌"],
    correctIndex: 2,
    reaction: "¡Obvio! La Lasagna nunca falla y más si es la que hace mi novia 😎",
  },
  {
    question: "¿Qué es lo que más te gusta hacer conmigo?",
    options: ["Ver series juntos 📺", "Dormir contigo 💤", "Comer algo rico 🍰", "Reírnos de memes 😂"],
    correctIndex: 1,
    reaction: "Dormir contigo es top, hasta los ronquidos me gustan 😂",
  },
  {
    question: "¿Cuál es mi animal favorito?",
    options: ["Perro 🦮", "Gato 😺", "Capibara 🦫", "Miquito 🐒"],
    correctIndex: 2,
    reaction: "La capibara es mi animal favorito, porque mi novia es una capilucha 🤭",
  },
  {
    question: "¿Qué día cumple años tu novio?",
    options: ["18-06-2000 🎂", "18-05-2002 🎉", "18-03-2002 🎈", "18-05-2001 🎁"],
    correctIndex: 1,
    reaction: "Para que nunca olvides mi cumpleaños preciosa 😘",
  },
];

const FunQuiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showReaction, setShowReaction] = useState(false);
  const [finished, setFinished] = useState(false);

  const handleSelect = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    if (index === questions[currentQ].correctIndex) {
      setScore(score + 1);
    }
    setShowReaction(true);

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
        setShowReaction(false);
      } else {
        setFinished(true);
      }
    }, 1800);
  };

  const getResultMessage = () => {
    if (score === questions.length) return "¡Me conoces al 100%! Eres crack 🏆";
    if (score >= questions.length / 2) return "¡Nada mal! Casi me conoces del todo 👏";
    return "Hmm... necesitamos pasar más tiempo juntos 😜";
  };

  const restart = () => {
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setShowReaction(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="brutal-card p-6 text-center space-y-4"
      >
        <p className="text-5xl">{score === questions.length ? "🎉" : score >= questions.length / 2 ? "😏" : "🤔"}</p>
        <h3 className="font-display text-xl font-bold text-foreground">
          {score}/{questions.length}
        </h3>
        <p className="text-foreground font-body">{getResultMessage()}</p>
        <button onClick={restart} className="brutal-button-secondary text-sm mt-2">
          Intentar de nuevo 🔄
        </button>
      </motion.div>
    );
  }

  const q = questions[currentQ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-xs font-body text-muted-foreground font-medium">
          {currentQ + 1}/{questions.length}
        </span>
        <div className="flex gap-1">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full border border-foreground ${
                i <= currentQ ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="font-display text-lg font-bold text-foreground mb-4">{q.question}</h3>

          <div className="grid grid-cols-2 gap-3">
            {q.options.map((option, i) => (
              <motion.button
                key={i}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelect(i)}
                className={`brutal-card p-3 text-sm font-body font-medium text-center transition-colors ${
                  selected === i
                    ? i === q.correctIndex
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-destructive text-destructive-foreground"
                    : "hover:bg-muted"
                }`}
              >
                {option}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showReaction && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center text-sm font-body text-muted-foreground mt-2"
          >
            {q.reaction}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FunQuiz;
