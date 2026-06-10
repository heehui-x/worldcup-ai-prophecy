export const PUNISHMENT_OPTIONS = [
  { id: 'headwash', emoji: '🙃' },
  { id: 'copy', emoji: '📜' },
  { id: 'milktea', emoji: '🧋' },
  { id: 'run', emoji: '🏃' },
  { id: 'avatar', emoji: '🤡' },
  { id: 'sing', emoji: '🎤' },
  { id: 'pushup', emoji: '💪' },
  { id: 'custom', emoji: '✍️' },
] as const;

export type PunishmentId = (typeof PUNISHMENT_OPTIONS)[number]['id'];
