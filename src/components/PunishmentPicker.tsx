import { PUNISHMENT_OPTIONS, type PunishmentId } from '../data/punishments';
import { useTranslation } from '../i18n';
import '../styles/punishment-picker.css';

interface PunishmentPickerProps {
  selectedId: PunishmentId;
  customText: string;
  onSelect: (id: PunishmentId) => void;
  onCustomChange: (text: string) => void;
}

export function PunishmentPicker({
  selectedId,
  customText,
  onSelect,
  onCustomChange,
}: PunishmentPickerProps) {
  const { t } = useTranslation();

  return (
    <section className="panel punishment-picker">
      <header className="panel__header">
        <span className="panel__badge">{t.steps.step} 03</span>
        <h2 className="panel__title">{t.steps.pickForfeit}</h2>
        <p className="panel__subtitle">{t.steps.pickForfeitSub}</p>
      </header>

      <div className="punishment-picker__grid">
        {PUNISHMENT_OPTIONS.map((item) => {
          const active = selectedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`punishment-chip ${active ? 'punishment-chip--active' : ''}`}
              onClick={() => onSelect(item.id)}
            >
              <span className="punishment-chip__emoji">{item.emoji}</span>
              <span className="punishment-chip__label">{t.punishment[item.id]}</span>
            </button>
          );
        })}
      </div>

      {selectedId === 'custom' && (
        <div className="punishment-picker__custom">
          <input
            type="text"
            className="punishment-picker__input"
            placeholder={t.punishment.customPlaceholder}
            value={customText}
            onChange={(e) => onCustomChange(e.target.value)}
            maxLength={40}
          />
        </div>
      )}
    </section>
  );
}
