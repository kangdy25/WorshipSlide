import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Pipette } from 'lucide-react';
import { hexColor } from '../../shared/lyrics';

const presets = [
  ['검정', '#000000'], ['백색', '#ffffff'], ['슬레이트', '#334155'], ['남색', '#172554'],
  ['청록', '#115e59'], ['올리브', '#3f6212'], ['적갈색', '#881337'], ['모래색', '#d6b98c'],
] as const;

export default function SlideColorPicker({ label, value, onChange }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [draft, setDraft] = useState<string>();
  const pickerRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      const picker = pickerRef.current;
      if (picker?.open && event.target instanceof Node && !picker.contains(event.target)) {
        picker.open = false;
      }
    }
    function dismissOnEscape(event: KeyboardEvent) {
      const picker = pickerRef.current;
      if (event.key !== 'Escape' || !picker?.open) return;
      const restoreFocus = picker.contains(document.activeElement);
      picker.open = false;
      if (restoreFocus) summaryRef.current?.focus();
    }
    document.addEventListener('pointerdown', dismissOutside, true);
    document.addEventListener('keydown', dismissOnEscape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside, true);
      document.removeEventListener('keydown', dismissOnEscape);
    };
  }, []);

  return (
    <details ref={pickerRef} className="lyricsColorPicker">
      <summary ref={summaryRef} className="lyricsColorSummary" aria-label={`${label} 선택`}>
        <span className="lyricsColorSwatch" style={{ backgroundColor: value }} />
        <span>{label}<small>{value.toUpperCase()}</small></span>
        <ChevronDown size={14} aria-hidden="true" />
      </summary>
      <div className="lyricsColorPopover">
        <div className="lyricsColorPresets" role="group" aria-label={`${label} 색상 견본`}>
          {presets.map(([name, color]) => (
            <button key={color} type="button" aria-label={name} aria-pressed={value.toLowerCase() === color}
              style={{ backgroundColor: color }} onClick={() => {
                onChange(color);
                if (pickerRef.current) pickerRef.current.open = false;
                summaryRef.current?.focus();
              }}>
              {value.toLowerCase() === color && <Check size={14} aria-hidden="true" />}
            </button>
          ))}
        </div>
        <div className="lyricsColorCustom">
          <label>
            HEX
            <input className="lyricsInput" value={draft ?? value.toUpperCase()} maxLength={7} spellCheck={false}
              aria-label={`${label} HEX`} onBlur={() => setDraft(undefined)} onChange={event => {
                const next = event.target.value;
                const hex = next.startsWith('#') ? next : '#' + next;
                setDraft(next);
                if (hexColor.test(hex)) onChange(hex.toLowerCase());
              }} />
          </label>
          <label className="lyricsColorSpectrum">
            <Pipette size={15} aria-hidden="true" />
            <span>스펙트럼</span>
            <input type="color" value={value} aria-label={`${label} 스펙트럼`} onChange={event => onChange(event.target.value)} />
          </label>
        </div>
      </div>
    </details>
  );
}
