"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";

type PasswordType = "random" | "memorable";

interface Options {
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

const CHARSETS: Record<keyof Options, string> = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?",
};

const WORDS = [
  "apple",
  "brave",
  "candle",
  "delta",
  "ember",
  "falcon",
  "garden",
  "harbor",
  "island",
  "jungle",
  "kettle",
  "lantern",
  "meadow",
  "nickel",
  "orbit",
  "pepper",
  "quartz",
  "river",
  "saddle",
  "timber",
  "umbrella",
  "velvet",
  "walnut",
  "yellow",
  "zephyr",
  "anchor",
  "blossom",
  "canyon",
  "dragon",
  "eagle",
  "forest",
  "glacier",
  "hammer",
  "ivory",
  "jasmine",
  "koala",
  "lemon",
  "marble",
  "nectar",
  "ocean",
  "planet",
  "quiver",
  "rocket",
  "silver",
  "tunnel",
  "unicorn",
  "violet",
  "willow",
  "amber",
  "breeze",
  "copper",
  "dolphin",
  "engine",
  "feather",
  "guitar",
  "helmet",
  "insect",
  "jacket",
  "kernel",
  "ladder",
  "magnet",
  "needle",
  "olive",
  "puzzle",
];

function randomInt(max: number): number {
  const limit = Math.floor(0xffffffff / max) * max;
  const buf = new Uint32Array(1);
  let x: number;
  do {
    crypto.getRandomValues(buf);
    x = buf[0];
  } while (x >= limit);
  return x % max;
}

function pick(str: string): string {
  return str[randomInt(str.length)];
}

function generateRandom(length: number, options: Options): string {
  const active = (Object.keys(CHARSETS) as (keyof Options)[]).filter(
    (k) => options[k],
  );
  if (active.length === 0) return "";

  const pool = active.map((k) => CHARSETS[k]).join("");
  // Guarantee at least one character from each selected set.
  const chars = active.map((k) => pick(CHARSETS[k]));
  while (chars.length < length) chars.push(pick(pool));

  // Shuffle so the guaranteed characters aren't always first.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.slice(0, length).join("");
}

const SEPARATORS = {
  none: { label: "Nothing", char: "" },
  dot: { label: "Dot", char: "." },
  hyphens: { label: "Hyphens", char: "-" },
  periods: { label: "Periods", char: "." },
  commas: { label: "Commas", char: "," },
  underscores: { label: "Underscores", char: "_" },
  numbers: { label: "Numbers", char: null },
  symbols: { label: "Symbols", char: null },
} as const;

type Separator = keyof typeof SEPARATORS;

function separatorChar(sep: Separator): string {
  const { char } = SEPARATORS[sep];
  if (char !== null) return char;
  return sep === "numbers" ? pick("0123456789") : pick("!@#$%&*-_+=?");
}

function generateMemorable(
  wordCount: number,
  options: Options,
  separator: Separator,
): string {
  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    let word = WORDS[randomInt(WORDS.length)];
    if (options.uppercase && !options.lowercase) {
      word = word.toUpperCase();
    } else if (options.uppercase) {
      word = word[0].toUpperCase() + word.slice(1);
    }
    words.push(word);
  }
  if (options.numbers) {
    const i = randomInt(words.length);
    words[i] = words[i] + randomInt(100);
  }
  if (options.symbols) {
    const i = randomInt(words.length);
    words[i] = words[i] + pick(CHARSETS.symbols);
  }
  return words
    .map((w, i) => (i < words.length - 1 ? w + separatorChar(separator) : w))
    .join("");
}

function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label="Password Generator logo"
    >
      <rect width="32" height="32" rx="8" fill="#4f46e5" />
      <path
        d="M11 14v-3a5 5 0 0 1 10 0v3"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <rect
        x="8.5"
        y="14"
        width="15"
        height="11"
        rx="2.5"
        fill="#ffffff"
      />
      <circle cx="16" cy="18.75" r="1.6" fill="#4f46e5" />
      <rect x="15.25" y="19.75" width="1.5" height="2.75" rx="0.75" fill="#4f46e5" />
    </svg>
  );
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={copy}
      aria-label="Copy password"
      className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export default function Home() {
  // Server always renders with the "dark" class (see layout.tsx) to avoid a
  // flash for the common case. If the user previously chose light, correct
  // it here before paint.
  const [dark, setDark] = useState(true);
  const [type, setTypeState] = useState<PasswordType>("random");
  const [length, setLength] = useState(16);
  const [wordCount, setWordCount] = useState(2);
  const [options, setOptions] = useState<Options>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
  });
  const [separator, setSeparator] = useState<Separator>("none");
  const [passwords, setPasswords] = useState<string[]>(["", "", ""]);

  const setType = (next: PasswordType) => {
    setTypeState(next);
    setOptions((prev) => ({ ...prev, symbols: next === "random" }));
  };

  const generate = useCallback(() => {
    const make =
      type === "random"
        ? () => generateRandom(length, options)
        : () => generateMemorable(wordCount, options, separator);
    setPasswords([make(), make(), make()]);
  }, [type, length, wordCount, options, separator]);

  useEffect(() => {
    // Regenerating pulls from crypto.getRandomValues, an impure side
    // effect that can't run during render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    generate();
  }, [generate]);

  useLayoutEffect(() => {
    // One-time correction from the external localStorage preference,
    // synced before paint so there's no visible flash.
    if (localStorage.getItem("theme") === "light") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const toggleOption = (key: keyof Options) => {
    setOptions((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      // Keep at least one character set selected.
      if (
        !next.uppercase &&
        !next.lowercase &&
        !next.numbers &&
        !next.symbols
      ) {
        return prev;
      }
      return next;
    });
  };

  return (
    <main className="flex-1 flex flex-col items-center px-4 py-6">
      <button
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        className="fixed top-4 right-4 z-10 rounded-full p-2 border border-black/10 dark:border-white/15 bg-white/80 dark:bg-neutral-900/80 backdrop-blur hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
      >
        {dark ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
          </svg>
        )}
      </button>

      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Logo className="w-8 h-8 shrink-0" />
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            Free Password Generator
          </h1>
        </div>
        <p className="text-center text-sm text-black/60 dark:text-white/60 mb-4">
          Strong, random & memorable passwords — generated locally in your
          browser and never sent anywhere.
        </p>

        <section className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 shadow-sm p-4 sm:p-6">
          {/* Generated passwords */}
          <div className="flex flex-col gap-2 mb-4">
            {passwords.map((pw, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-black/30 px-4 py-3"
              >
                <code className="flex-1 font-mono text-sm sm:text-base break-all select-all">
                  {pw || "…"}
                </code>
                <CopyButton value={pw} />
              </div>
            ))}
          </div>

          {/* Type + Separators */}
          <div className="mb-4 flex flex-wrap items-end gap-4">
            <div>
              <div className="text-sm font-medium mb-2">Type</div>
              <div className="inline-flex rounded-lg border border-black/10 dark:border-white/15 p-1 gap-1">
                {(["random", "memorable"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize transition-colors ${
                      type === t
                        ? "bg-indigo-600 text-white dark:bg-indigo-500"
                        : "hover:bg-black/5 dark:hover:bg-white/10"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            {type === "memorable" && (
              <div>
                <label
                  htmlFor="separator"
                  className="block text-sm font-medium mb-2"
                >
                  Separators
                </label>
                <select
                  id="separator"
                  value={separator}
                  onChange={(e) => setSeparator(e.target.value as Separator)}
                  className="rounded-lg border border-black/10 dark:border-white/15 bg-white dark:bg-neutral-900 px-3 py-2 text-sm"
                >
                  {(Object.keys(SEPARATORS) as Separator[]).map((key) => (
                    <option key={key} value={key}>
                      {SEPARATORS[key].label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Length / word count */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2 gap-2">
              <label htmlFor="length" className="text-sm font-medium">
                {type === "random" ? "Length" : "Words"}
              </label>
              <div className="flex items-center gap-2">
                {type === "random" && (
                  <div className="flex gap-2">
                    {[8, 16, 32].map((n) => (
                      <button
                        key={n}
                        onClick={() => setLength(n)}
                        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                          length === n
                            ? "bg-indigo-600 text-white dark:bg-indigo-500"
                            : "border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                )}
                <input
                  type="number"
                  min={type === "random" ? 8 : 2}
                  max={type === "random" ? 64 : 8}
                  value={type === "random" ? length : wordCount}
                  onChange={(e) => {
                    const min = type === "random" ? 8 : 2;
                    const max = type === "random" ? 64 : 8;
                    const raw = Number(e.target.value);
                    if (Number.isNaN(raw)) return;
                    const clamped = Math.min(max, Math.max(min, raw));
                    if (type === "random") setLength(clamped);
                    else setWordCount(clamped);
                  }}
                  className="w-14 text-sm font-mono tabular-nums text-center rounded-md bg-black/5 dark:bg-white/10 px-2 py-0.5 border border-transparent focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>
            <input
              id="length"
              type="range"
              min={type === "random" ? 8 : 2}
              max={type === "random" ? 64 : 8}
              value={type === "random" ? length : wordCount}
              onChange={(e) =>
                type === "random"
                  ? setLength(Number(e.target.value))
                  : setWordCount(Number(e.target.value))
              }
              className="w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          {/* Options */}
          <div className="mb-4">
            <div className="text-sm font-medium mb-2">Options</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(Object.keys(CHARSETS) as (keyof Options)[]).map((key) => (
                <label
                  key={key}
                  className="flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/10 px-3 py-2 text-sm capitalize cursor-pointer hover:bg-black/[0.03] dark:hover:bg-white/5 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={options[key]}
                    onChange={() => toggleOption(key)}
                    className="accent-indigo-600 dark:accent-indigo-400"
                  />
                  {key}
                </label>
              ))}
            </div>
          </div>

          <button
            onClick={generate}
            className="w-full rounded-xl bg-indigo-600 dark:bg-indigo-500 text-white font-semibold py-2.5 hover:bg-indigo-500 dark:hover:bg-indigo-400 transition-colors"
          >
            Regenerate
          </button>
        </section>

        <footer className="text-center text-xs text-black/40 dark:text-white/40 mt-4 space-y-1">
          <p>Use a unique password for every account.</p>
          <p>
            © {new Date().getFullYear()}{" "}
            <a
              href="https://softono.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black/70 dark:hover:text-white/70 underline"
            >
              Softono
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
