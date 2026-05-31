import {
  useId,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import InputDigit from "./InputDigit";

const SINGLE_DIGIT = /^\d$/;
const DIGITS_ONLY = /^\d+$/;

type AuthCodeInputProps = Readonly<{
  length: number;
  isDisabled?: boolean;
  helpText?: ReactNode;
  onSubmit: (code: string) => void;
}>;

function InfoIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="11" x2="12" y2="16" />
      <circle cx="12" cy="8" r="0.5" fill="currentColor" />
    </svg>
  );
}

const createEmptyCode = (length: number): string[] =>
  Array<string>(length).fill("");

export default function AuthCodeInput({
  length,
  isDisabled = false,
  helpText,
  onSubmit,
}: AuthCodeInputProps) {
  const [code, setCode] = useState<string[]>(() => createEmptyCode(length));
  const [focusedIndex, setFocusedIndex] = useState(0);
  const tooltipId = useId();

  const clampIndex = (index: number) =>
    Math.max(0, Math.min(length - 1, index));

  const setDigitAt = (index: number, digit: string) => {
    setCode((prev) => prev.map((d, i) => (i === index ? digit : d)));
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowLeft":
        setFocusedIndex((i) => clampIndex(i - 1));
        return;
      case "ArrowRight":
        setFocusedIndex((i) => clampIndex(i + 1));
        return;
      case "Backspace":
        if (code[index]) {
          setDigitAt(index, "");
        } else if (index > 0) {
          setDigitAt(index - 1, "");
          setFocusedIndex(clampIndex(index - 1));
        }
        return;
      default:
        if (!SINGLE_DIGIT.test(event.key)) return;
        setDigitAt(index, event.key);
        setFocusedIndex((i) => clampIndex(i + 1));
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text");
    if (!DIGITS_ONLY.test(pasted)) return;

    setCode((prev) => prev.map((d, i) => pasted[i] ?? d));
    setFocusedIndex(clampIndex(pasted.length));
  };

  const handleReset = () => {
    setCode(createEmptyCode(length));
    setFocusedIndex(0);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(code.join(""));
  };

  const canSubmit = code.every(Boolean);
  const canReset = code.some(Boolean);

  return (
    <div className="wrapper">
      <form className="container" onSubmit={handleSubmit}>
        {helpText && (
          <div className="info">
            <button
              type="button"
              className="info-button"
              aria-label="What happens when I submit?"
              aria-describedby={tooltipId}
            >
              <InfoIcon />
            </button>
            <div role="tooltip" id={tooltipId} className="info-tooltip">
              {helpText}
            </div>
          </div>
        )}
        <div className="flex-container">
          {code.map((digit, index) => (
            <InputDigit
              key={index}
              value={digit}
              isFocused={focusedIndex === index}
              disabled={isDisabled}
              onFocus={() => setFocusedIndex(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              onPaste={handlePaste}
            />
          ))}
        </div>
        <div className="flex-container">
          <button
            type="reset"
            className="button button--secondary"
            disabled={!canReset || isDisabled}
            onClick={handleReset}
          >
            Reset
          </button>
          <button
            type="submit"
            className="button button--primary"
            disabled={!canSubmit || isDisabled}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
