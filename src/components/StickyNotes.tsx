import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const stickerOptions = ["💜", "⭐", "🌸", "✨", "🦋", "🎀", "📚", "🍬"];

const prefilledNotes = [
  { text: "Eres la mejor profe del mundo 💜", color: "bg-primary", rotation: -3 },
  { text: "Nota mental: hacerte reír más seguido", color: "bg-secondary", rotation: 2 },
  { text: "Gracias por enseñarme a ser mejor persona 📚", color: "bg-accent", rotation: -1 },
];

const StickyNotes = () => {
  const [notes, setNotes] = useState(prefilledNotes);
  const [newNote, setNewNote] = useState("");
  const [selectedSticker, setSelectedSticker] = useState("💜");
  const [showInput, setShowInput] = useState(false);

  const colors = ["bg-primary", "bg-secondary", "bg-accent"];

  const addNote = () => {
    if (!newNote.trim()) return;
    setNotes([
      ...notes,
      {
        text: `${newNote} ${selectedSticker}`,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 6 - 3,
      },
    ]);
    setNewNote("");
    setShowInput(false);
  };

  return (
    <div className="space-y-4">
      <div className="text-center space-y-2">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Tu libreta de notas 📒
        </h2>
        <p className="text-sm text-muted-foreground font-body">
          Déjame notitas (o stickers, lo que prefieras)
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <AnimatePresence>
          {notes.map((note, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: note.rotation }}
              exit={{ scale: 0 }}
              whileHover={{ scale: 1.05, rotate: 0 }}
              className={`${note.color} p-4 rounded-sm border-2 border-foreground cursor-default`}
              style={{ boxShadow: "3px 3px 0px hsl(0 0% 8%)" }}
            >
              <p className="font-body text-xs font-medium text-primary-foreground leading-relaxed">
                {note.text}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showInput ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="brutal-card p-4 space-y-3 overflow-hidden"
          >
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Escribe tu nota aquí..."
              maxLength={80}
              className="w-full bg-transparent border-2 border-foreground rounded-lg p-2 font-body text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              rows={2}
            />
            <div className="flex gap-2 flex-wrap">
              {stickerOptions.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSticker(s)}
                  className={`text-xl p-1 rounded transition-transform ${
                    selectedSticker === s ? "scale-125 ring-2 ring-primary" : ""
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={addNote} className="brutal-button text-sm flex-1">
                Pegar nota ✏️
              </button>
              <button
                onClick={() => setShowInput(false)}
                className="brutal-button-secondary text-sm"
              >
                ✕
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setShowInput(true)}
            className="brutal-button-accent w-full text-sm"
          >
            + Añadir nota 📝
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StickyNotes;
