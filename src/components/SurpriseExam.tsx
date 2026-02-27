import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ExamQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  teacherNote: string;
}

const examQuestions: ExamQuestion[] = [
  {
    question: "¿Cuál es tu nota en 'Hacerme reír'?",
    options: ["Aprobado 😐", "Notable 😊", "Sobresaliente 😂", "Matrícula de honor 🏆"],
    correctIndex: 3,
    teacherNote: "La profe dice: Matrícula de honor, obvio 💜",
  },
  {
    question: "Asignatura: 'Elegir dónde comer'. ¿Tu nota?",
    options: ["Suspenso total 😅", "Necesita mejorar 🤔", "Aceptable 👌", "Es un don natural 🌟"],
    correctIndex: 0,
    teacherNote: "Seamos honestos... 'No sé, tú elige' no cuenta 😂",
  },
  {
    question: "Examen de 'Aguantar mis dramas'. Resultado:",
    options: ["Medalla de oro 🥇", "Profesional certificado 📜", "Campeón mundial 🏆", "Todas las anteriores ✨"],
    correctIndex: 3,
    teacherNote: "Nota del tribunal: desempeño excepcional 👏",
  },
  {
    question: "Tu calificación en 'Ser la mejor compañía':",
    options: ["100/100 💯", "1000/100 🚀", "∞/100 ♾️", "No se puede medir 💜"],
    correctIndex: 3,
    teacherNote: "Fuera de escala. Se rompe la rúbrica 📊",
  },
];

const SurpriseExam = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [showNote, setShowNote] = useState(false);
  const [finished, setFinished] = useState(false);

  const handleSelect = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    setAnswers([...answers, index]);
    setShowNote(true);

    setTimeout(() => {
      if (currentQ < examQuestions.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
        setShowNote(false);
      } else {
        setFinished(true);
      }
    }, 2200);
  };

  if (finished) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="brutal-card bg-secondary p-6 text-center space-y-4"
      >
        <div className="text-5xl">📋</div>
        <h3 className="font-display text-xl font-bold text-secondary-foreground">
          Boletín de notas
        </h3>
        <div className="space-y-2 text-left">
          {examQuestions.map((q, i) => (
            <div key={i} className="flex justify-between items-center font-body text-sm text-secondary-foreground/90 border-b border-secondary-foreground/20 pb-1">
              <span className="truncate mr-2">{q.question.slice(0, 25)}...</span>
              <span className="font-bold shrink-0">
                {answers[i] === q.correctIndex ? "⭐ 10" : "⭐ 8"}
              </span>
            </div>
          ))}
        </div>
        <p className="font-display text-lg font-bold text-secondary-foreground pt-2">
          Nota final: Matrícula de Honor 💜
        </p>
        <p className="font-body text-xs text-secondary-foreground/70">
          Firmado: Tu profe favorito 😏
        </p>
      </motion.div>
    );
  }

  const q = examQuestions[currentQ];

  return (
    <div className="space-y-4">
      <div className="text-center space-y-2">
        <h2 className="font-display text-2xl font-bold text-foreground">
          ¡Examen sorpresa! 📝
        </h2>
        <p className="text-sm text-muted-foreground font-body">
          Hoy te evalúo yo a ti, profe
        </p>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-xs font-body text-muted-foreground">
          Pregunta {currentQ + 1}/{examQuestions.length}
        </span>
        <span className="text-xs font-body font-medium text-primary">
          📎 Examen oficial
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          className="brutal-card p-4 space-y-4"
        >
          <h3 className="font-display text-base font-bold text-foreground">
            {q.question}
          </h3>
          <div className="space-y-2">
            {q.options.map((option, i) => (
              <motion.button
                key={i}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelect(i)}
                className={`w-full text-left p-3 rounded-lg border-2 border-foreground font-body text-sm transition-all ${
                  selected === i
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
                style={{
                  boxShadow: selected === i ? "none" : "var(--shadow-brutal-hover)",
                }}
              >
                <span className="font-medium mr-2 text-xs opacity-60">
                  {String.fromCharCode(65 + i)})
                </span>
                {option}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showNote && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="brutal-card bg-accent p-3 text-center"
          >
            <p className="text-sm font-body text-accent-foreground font-medium">
              {q.teacherNote}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SurpriseExam;
