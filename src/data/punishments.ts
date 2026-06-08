export const PUNISHMENT_OPTIONS = [
  { id: 'headwash', label: '倒立洗头', emoji: '🙃' },
  { id: 'copy', label: '抄党章', emoji: '📜' },
  { id: 'milktea', label: '请全群喝奶茶', emoji: '🧋' },
  { id: 'run', label: '裸奔三圈', emoji: '🏃' },
  { id: 'avatar', label: '换丑头像一周', emoji: '🤡' },
  { id: 'sing', label: 'KTV 唱《征服》', emoji: '🎤' },
  { id: 'pushup', label: '俯卧撑 100 个', emoji: '💪' },
  { id: 'custom', label: '自定义惩罚', emoji: '✍️' },
] as const;

export type PunishmentId = (typeof PUNISHMENT_OPTIONS)[number]['id'];
