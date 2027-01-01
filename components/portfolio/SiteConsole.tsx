'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from 'react';
import { Terminal, X } from 'lucide-react';

type Panel = ComponentType<{ open: boolean; onClose: () => void }>;

type SiteConsoleProps = { onOpen: () => void };

/** The header button and dialog. The console itself loads on first use. */
export function SiteConsole({ onOpen }: SiteConsoleProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [Panel, setPanel] = useState<Panel | null>(null);

  const openConsole = useCallback(() => {
    onOpen();
    dialogRef.current?.showModal();
    setOpen(true);
    setFailed(false);
    import('./ConsolePanel').then(
      (module) => setPanel(() => module.ConsolePanel),
      () => setFailed(true),
    );
  }, [onOpen]);

  function closeConsole() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== 'k') return;
      if (!(event.ctrlKey || event.metaKey)) return;
      if (event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (dialogRef.current?.open) dialogRef.current.close();
      else openConsole();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openConsole]);

  // Close on a click outside, but not when a text selection ends there.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    let pressedOutside = false;
    const onMouseDown = (event: MouseEvent) => {
      pressedOutside = event.target === dialog;
    };
    const onClick = (event: MouseEvent) => {
      if (pressedOutside && event.target === dialog) dialog.close();
    };
    dialog.addEventListener('mousedown', onMouseDown);
    dialog.addEventListener('click', onClick);
    return () => {
      dialog.removeEventListener('mousedown', onMouseDown);
      dialog.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        className="icon-button console-toggle"
        aria-label="Open the console"
        aria-haspopup="dialog"
        title="Open the console (Ctrl+K)"
        onClick={openConsole}
      >
        <Terminal size={17} aria-hidden="true" />
        <span>Console</span>
      </button>
      <dialog
        ref={dialogRef}
        className="console"
        aria-labelledby="console-title"
        onClose={() => setOpen(false)}
      >
        <div className="console-frame">
          <div className="figure-head console-head">
            <span id="console-title">Console</span>
            <button type="button" onClick={closeConsole}>
              Close <X size={14} aria-hidden="true" />
            </button>
          </div>
          {Panel ? (
            <Panel open={open} onClose={closeConsole} />
          ) : (
            <output className="console-log console-note">
              {failed
                ? 'The console couldn’t load. Check your connection, then reload the page.'
                : 'Loading…'}
            </output>
          )}
        </div>
      </dialog>
    </>
  );
}
