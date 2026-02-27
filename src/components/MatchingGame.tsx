import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Pair {
  id: number;
  left: string;
  right: string;
}

const pairs: Pair[] = [
  { id: 1, left: "Primera conversación 💬", right: "Inolvidable" },
  { id: 2, left: "Nuestros memes 📱", right: "Terapia gratis" },
  { id: 3, left: "Tus clases 📚", right: "Arte puro" },
  { id: 4, left: "Tu risa 😂", right: "Mi canción favorita" },
  { id: 5, left: "Tus abrazos 🤗", right: "La mejor almohada" },
];

const MatchingGame = () => {
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: number; right: number } | null>(null);
  const [shuffledRight] = useState(() => [...pairs].sort(() => Math.random() - 0.5));

  const handleLeftClick = (id: number) => {
    if (matched.includes(id)) return;
    setSelectedLeft(id);
    setWrongPair(null);
  };

  const handleRightClick = (id: number) => {
    if (matched.includes(id) || selectedLeft === null) return;
    if (selectedLeft === id) {
      setMatched((prev) => [...prev, id]);
      setSelectedLeft(null);
    } else {
      setWrongPair({ left: selectedLeft, right: id });
      setTimeout(() => {
        setWrongPair(null);
        setSelectedLeft(null);
      }, 800);
    }
  };

  const allMatched = matched.length === pairs.length;

  return (
    <div className="space-y-4">
      <div className="text-center space-y-2">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Conecta los puntos ✏️
        </h2>
        <p className="text-sm text-muted-foreground font-body">
          Une cada cosa de la izquierda con su match de la derecha
        </p>
      </div>

      <AnimatePresence>
        {allMatched ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="brutal-card bg-primary p-6 text-center space-y-3"
          >
            <p className="text-4xl">⭐</p>
            <p className="font-display text-lg font-bold text-primary-foreground">
              ¡Sobresaliente! Nota: 10/10
            </p>
            <p className="font-body text-sm text-primary-foreground/90">
              La profe estaría orgullosa 😏
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {/* Left column */}
            <div className="space-y-2">
              {pairs.map((pair) => (
                <motion.button
                  key={`l-${pair.id}`}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleLeftClick(pair.id)}
                  className={`w-full brutal-card p-3 text-xs font-body font-medium text-left transition-colors ${
                    matched.includes(pair.id)
                      ? "bg-primary text-primary-foreground opacity-60"
                      : selectedLeft === pair.id
                      ? "bg-accent text-accent-foreground"
                      : wrongPair?.left === pair.id
                      ? "bg-destructive text-destructive-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  {pair.left}
                </motion.button>
              ))}
            </div>

            {/* Right column */}
            <div className="space-y-2">
              {shuffledRight.map((pair) => (
                <motion.button
                  key={`r-${pair.id}`}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleRightClick(pair.id)}
                  className={`w-full brutal-card p-3 text-xs font-body font-medium text-left transition-colors ${
                    matched.includes(pair.id)
                      ? "bg-primary text-primary-foreground opacity-60"
                      : wrongPair?.right === pair.id
                      ? "bg-destructive text-destructive-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  {pair.right}
                </motion.button>
              ))}
            </div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex justify-center gap-1">
        {pairs.map((_, i) => (
          <motion.span
            key={i}
            animate={matched.length > i ? { scale: [0, 1.3, 1] } : {}}
            className="text-lg"
          >
            {matched.length > i ? "⭐" : "☆"}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

export default MatchingGame;
