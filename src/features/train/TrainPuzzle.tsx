"use client";

import { useEffect, useId, useRef, useState, type DragEvent } from "react";
import type { FillNote, TextNote, TrainNote } from "@/content/train-notes";

// The interactive half of a train note. Fill notes: drag a loose word onto a blank, or tap a word then tap a blank.
// Text notes: type the answer and press Enter. Everything is a real button or input, so the keyboard works too.
// The answers live in src/content/train-notes.ts and never appear on screen until the reader gets them right.

const normalize = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");

export function TrainPuzzle({ note }: { note: TrainNote }) {
  return note.kind === "fill" ? <FillPuzzle note={note} /> : <TextPuzzle note={note} />;
}

function Solved({ heading, body }: { heading: string; body: string }) {
  return (
    <div className="train-solved" role="status">
      <p className="train-solved-kicker">
        <span aria-hidden="true">✓</span> SOLVED · STAMPED
      </p>
      <h4>{heading}</h4>
      <p>{body}</p>
    </div>
  );
}

function FillPuzzle({ note }: { note: FillNote }) {
  // Shuffle the chips once so the answer is not simply the order they are written in.
  const [pool, setPool] = useState(() => [...note.words].sort(() => Math.random() - 0.5));
  const [placed, setPlaced] = useState<Record<number, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [missed, setMissed] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const missTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (missTimer.current) clearTimeout(missTimer.current);
  }, []);

  const nudge = (index: number) => {
    setMissed(index);
    if (missTimer.current) clearTimeout(missTimer.current);
    missTimer.current = setTimeout(() => setMissed(null), 480);
  };

  const place = (index: number, word: string) => {
    if (solved || !pool.includes(word)) return;
    if (note.blanks[index].some((answer) => normalize(answer) === normalize(word))) {
      const next = { ...placed, [index]: word };
      // If a word was already there, send it back to the pool instead of dropping it.
      const rest = pool.filter((chip) => chip !== word);
      if (placed[index]) rest.push(placed[index]);
      setPlaced(next);
      setPool(rest);
      setSelected(null);
      if (note.blanks.every((_, i) => next[i])) setSolved(true);
    } else {
      nudge(index);
    }
  };

  const takeBack = (index: number) => {
    if (solved || !placed[index]) return;
    setPool((chips) => [...chips, placed[index]]);
    setPlaced((current) => {
      const next = { ...current };
      delete next[index];
      return next;
    });
    setSelected(null);
  };

  const blank = (index: number, key: string) => {
    const value = placed[index];
    return (
      <button
        key={key}
        type="button"
        className={`train-blank${value ? " is-filled" : ""}${missed === index ? " is-wrong" : ""}`}
        disabled={solved}
        onClick={() => (value ? takeBack(index) : selected && place(index, selected))}
        onDragOver={(event) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = "move";
        }}
        onDrop={(event) => {
          event.preventDefault();
          const word = event.dataTransfer.getData("text/plain");
          if (word) place(index, word);
        }}
        aria-label={value ? `Blank ${index + 1}: ${value}. Click to take it back.` : `Blank ${index + 1}. Drop or tap a word here.`}
      >
        {value ?? "DROP"}
      </button>
    );
  };

  return (
    <div className="train-puzzle">
      <p className="train-how">
        <span aria-hidden="true">↔</span> Drag a word into a blank — or tap a word, then tap a blank.
      </p>
      <div className="train-code" role="group" aria-label="Fill the blanks in the code">
        {note.lines.map((line, lineIndex) => (
          <div className="train-code-line" key={lineIndex}>
            {line.split(/(\{\{\d+\}\})/g).map((part, partIndex) => {
              const match = part.match(/^\{\{(\d+)\}\}$/);
              if (!match) return <span key={partIndex}>{part}</span>;
              return blank(Number(match[1]), `${lineIndex}-${partIndex}`);
            })}
          </div>
        ))}
      </div>
      {!solved && (
        <div className="train-chips" role="group" aria-label="Words that lost their place">
          {pool.map((word, index) => (
            <button
              key={word}
              type="button"
              draggable
              className={`train-chip${selected === word ? " is-selected" : ""}`}
              aria-pressed={selected === word}
              data-autofocus={index === 0 ? "" : undefined}
              onClick={() => setSelected((current) => (current === word ? null : word))}
              onDragStart={(event: DragEvent<HTMLButtonElement>) => {
                event.dataTransfer.setData("text/plain", word);
                event.dataTransfer.effectAllowed = "move";
                setSelected(word);
              }}
              onDragEnd={() => setSelected(null)}
            >
              {word}
            </button>
          ))}
        </div>
      )}
      {solved && <Solved heading={note.solvedHeading} body={note.solvedBody} />}
    </div>
  );
}

function TextPuzzle({ note }: { note: TextNote }) {
  const id = useId();
  const [value, setValue] = useState("");
  const [missed, setMissed] = useState(false);
  const [solved, setSolved] = useState(false);
  const missTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (missTimer.current) clearTimeout(missTimer.current);
  }, []);

  return (
    <div className="train-puzzle">
      {!solved && (
        <form
          className={`train-answer${missed ? " is-wrong" : ""}`}
          onSubmit={(event) => {
            event.preventDefault();
            if (note.answers.some((answer) => normalize(answer) === normalize(value))) setSolved(true);
            else {
              setMissed(true);
              if (missTimer.current) clearTimeout(missTimer.current);
              missTimer.current = setTimeout(() => setMissed(false), 500);
            }
          }}
        >
          <label className="train-answer-label" htmlFor={id}>
            Your answer
          </label>
          <div className="train-answer-row">
            <input
              id={id}
              data-autofocus
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              value={value}
              placeholder={note.placeholder}
              onChange={(event) => setValue(event.target.value)}
            />
            <button type="submit">STAMP IT</button>
          </div>
        </form>
      )}
      {solved && <Solved heading={note.solvedHeading} body={note.solvedBody} />}
    </div>
  );
}
