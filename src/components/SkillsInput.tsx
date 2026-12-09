"use client";

import { forwardRef, useState } from "react";
import { Input } from "./ui/input";
import { X } from "lucide-react";

const MAX_SKILLS = 3;
const MAX_SKILL_LENGTH = 100;

interface SkillsInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "value" | "onChange"
  > {
  value: string[];
  onChange: (skills: string[]) => void;
}

const SkillsInput = forwardRef<HTMLInputElement, SkillsInputProps>(
  function SkillsInput({ value, onChange, onKeyDown, onBlur, ...props }, ref) {
    const [input, setInput] = useState("");
    const isFull = value.length >= MAX_SKILLS;

    function addSkills(raw: string) {
      const candidates = raw
        .split(",")
        .map((skill) => skill.trim().replace(/\s+/g, " "))
        .filter(Boolean)
        .map((skill) => skill.slice(0, MAX_SKILL_LENGTH));

      if (!candidates.length) {
        setInput("");
        return;
      }

      const next = [...value];

      for (const skill of candidates) {
        if (next.length >= MAX_SKILLS) break;

        const alreadyExists = next.some(
          (existing) => existing.toLowerCase() === skill.toLowerCase(),
        );

        if (!alreadyExists) next.push(skill);
      }

      if (next.length !== value.length) onChange(next);
      setInput("");
    }

    function removeSkill(skill: string) {
      onChange(value.filter((existing) => existing !== skill));
    }

    return (
      <div>
        <Input
          {...props}
          ref={ref}
          value={input}
          autoComplete="off"
          maxLength={MAX_SKILL_LENGTH}
          placeholder={
            isFull ? "Maximum of 3 skills reached" : "Type a skill and press comma to separate"
          }
          disabled={isFull}
          onChange={(event) => setInput(event.target.value)}
          onBlur={(event) => {
            addSkills(input);
            onBlur?.(event);
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);

            if (event.key === "Enter" || event.key === ",") {
              if (!input.trim() && event.key === "Enter") return;

              event.preventDefault();
              addSkills(input);
            } else if (
              event.key === "Backspace" &&
              input === "" &&
              value.length > 0
            ) {
              event.preventDefault();
              onChange(value.slice(0, -1));
            }
          }}
        />
        <div className="mt-2 flex flex-wrap gap-2">
          {value.map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-1 rounded bg-secondary px-2 py-1 text-secondary-foreground"
            >
              <span>{skill}</span>
              <button
                type="button"
                aria-label={`Remove ${skill}`}
                onClick={() => removeSkill(skill)}
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {value.length}/{MAX_SKILLS} skills
        </p>
      </div>
    );
  },
);

export default SkillsInput;
