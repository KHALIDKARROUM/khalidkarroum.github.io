'use client';

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type SubmitEvent,
} from 'react';
import { useRouter } from 'next/navigation';
import { CornerDownLeft } from 'lucide-react';
import { complete, ConsoleContext, runCommand } from './console-commands';

type Entry = { id: number; input: string; output: ReactNode };

const suggestions = [
  'help',
  'whoami',
  'projects',
  'skills',
  'availability',
  'cv',
  'contact',
];

type ConsolePanelProps = { open: boolean; onClose: () => void };

export function ConsolePanel({ open, onClose }: ConsolePanelProps) {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  // Position in the history; equal to its length while typing a new command.
  const [cursor, setCursor] = useState(0);
  const [value, setValue] = useState('');
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // On touch screens, leave the keyboard closed so the suggestions stay visible.
  useEffect(() => {
    if (open && window.matchMedia('(hover: hover)').matches) {
      inputRef.current?.focus();
    }
  }, [open]);

  // Show the newest command at the top when its output is taller than the log.
  useEffect(() => {
    const log = logRef.current;
    const newest = log?.querySelector<HTMLElement>('.console-entry:last-child');
    if (log && newest) log.scrollTop = newest.offsetTop - log.offsetTop;
  }, [entries]);

  function run(command: string) {
    const input = command.trim();
    if (!input) return;

    const { output, effect } = runCommand(input);
    setValue('');
    setHistory([...history, input]);
    setCursor(history.length + 1);
    if (output) {
      setEntries([...entries, { id: history.length + 1, input, output }]);
    }

    if (effect?.type === 'clear') setEntries([]);
    if (effect?.type === 'close') onClose();
    if (effect?.type === 'new-tab') {
      window.open(effect.href, '_blank', 'noopener,noreferrer');
    }
    if (effect?.type === 'navigate') {
      onClose();
      router.push(effect.href);
    }
  }

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    run(value);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      const next = cursor + (event.key === 'ArrowUp' ? -1 : 1);
      if (next < 0 || next > history.length) return;
      setCursor(next);
      setValue(history[next] ?? '');
    }
    // Without anything to complete, Tab keeps moving the focus as usual.
    if (event.key === 'Tab' && !event.shiftKey) {
      const completed = complete(value);
      if (!completed) return;
      event.preventDefault();
      setValue(completed);
    }
  }

  return (
    <ConsoleContext value={{ run, close: onClose }}>
      <div
        className="console-log"
        ref={logRef}
        role="log"
        aria-label="Console output"
      >
        <p className="console-intro">
          Ask my portfolio. <em>It answers.</em>
        </p>
        <p className="console-note">
          Type a command, or a word like “python” or “finance”.
        </p>
        {entries.map((entry) => (
          <div className="console-entry" key={entry.id}>
            <span className="console-prompt">In [{entry.id}]:</span>
            <p className="console-input-echo">{entry.input}</p>
            <span className="console-prompt is-out">Out [{entry.id}]:</span>
            <div className="console-output">{entry.output}</div>
          </div>
        ))}
      </div>

      <div className="console-suggestions" aria-label="Suggested commands">
        {suggestions.map((command) => (
          <button type="button" key={command} onClick={() => run(command)}>
            {command}
          </button>
        ))}
      </div>

      <form className="console-form" onSubmit={onSubmit}>
        <label className="console-prompt" htmlFor="console-input">
          <span className="visually-hidden">Command</span>
          <span aria-hidden="true">In [{history.length + 1}]:</span>
        </label>
        <input
          id="console-input"
          ref={inputRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="type a command"
          maxLength={120}
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          enterKeyHint="go"
          spellCheck={false}
        />
        <button type="submit" className="console-submit" aria-label="Run">
          <CornerDownLeft size={16} aria-hidden="true" />
        </button>
      </form>
    </ConsoleContext>
  );
}
