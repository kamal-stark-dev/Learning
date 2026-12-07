import { useState, type SubmitEvent } from "react";
import { Button } from "./Button";
import { useHabits } from "../context/useHabits";

export default function HabitForm() {
  const [name, setName] = useState("");

  const { addHabit } = useHabits();

  function HandleSubmit(e: SubmitEvent) {
    e.preventDefault();

    if (name.trim() === "") return;

    addHabit(name);

    setName("");
  }

  return (
    <form className="flex gap-2" onSubmit={HandleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        className="flex-1 bg-zinc-800 px-4 py-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        placeholder="New habit..."
      />
      <Button
        variant="primary"
        disabled={name.trim() === ""}
        className="rounded-lg px-4 py-2 font-medium"
      >
        Add Habit
      </Button>
    </form>
  );
}
