import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FlipCardProps {
  front: string;
  back: string;
  emoji: string;
  index: number;
}

const FlipCard = ({ front, back, emoji, index }: FlipCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      viewport={{ once: true }}
      className="w-full cursor-pointer perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full h-40"
      >
        {/* Front */}
        <div
          className="absolute inset-0 brutal-card flex flex-col items-center justify-center gap-2 p-4"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="text-3xl">{emoji}</span>
          <p className="font-display font-bold text-foreground text-center text-sm">{front}</p>
          <span className="text-xs text-muted-foreground">tap 👆</span>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 brutal-card bg-primary flex items-center justify-center p-4"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <motion.img
            src={back}
            alt={front}
            className="w-full h-full object-cover rounded-lg"
            animate={{ scale: hovered ? 1.3 : 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ zIndex: 10 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FlipCard;
