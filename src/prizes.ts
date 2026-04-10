export interface Prize {
  id: string;
  name: string;
  description: string;
  emoji: string;
  tier: 'grand' | 'first' | 'second' | 'consolation';
  color: string;
  glowColor: string;
  weight: number; // higher = more likely
}

export const PRIZES: Prize[] = [
  {
    id: 'grand',
    name: 'GIẢI ĐẶC BIỆT',
    description: 'Chiết khấu đặc biệt 15%',
    emoji: '💎',
    tier: 'grand',
    color: 'from-yellow-300 via-amber-400 to-yellow-500',
    glowColor: 'rgba(251, 191, 36, 0.8)',
    weight: 2,
  },
  {
    id: 'first-1',
    name: 'GIẢI NHẤT',
    description: 'Chiết khấu 10%',
    emoji: '🏆',
    tier: 'first',
    color: 'from-orange-400 via-amber-500 to-orange-500',
    glowColor: 'rgba(249, 115, 22, 0.7)',
    weight: 5,
  },
  {
    id: 'first-2',
    name: 'GIẢI NHẤT',
    description: 'Gói nội thất miễn phí',
    emoji: '🛋️',
    tier: 'first',
    color: 'from-purple-400 via-violet-500 to-purple-600',
    glowColor: 'rgba(168, 85, 247, 0.7)',
    weight: 5,
  },
  {
    id: 'second-1',
    name: 'GIẢI NHÌ',
    description: 'Chiết khấu 5%',
    emoji: '🎁',
    tier: 'second',
    color: 'from-cyan-400 via-blue-500 to-cyan-500',
    glowColor: 'rgba(6, 182, 212, 0.7)',
    weight: 15,
  },
  {
    id: 'second-2',
    name: 'GIẢI NHÌ',
    description: 'Gói Smart Home',
    emoji: '🏠',
    tier: 'second',
    color: 'from-emerald-400 via-green-500 to-emerald-500',
    glowColor: 'rgba(16, 185, 129, 0.7)',
    weight: 15,
  },
  {
    id: 'consolation-1',
    name: 'QUÀ MAY MẮN',
    description: 'Voucher quà tặng cao cấp',
    emoji: '🎫',
    tier: 'consolation',
    color: 'from-pink-400 via-rose-500 to-pink-500',
    glowColor: 'rgba(244, 114, 182, 0.6)',
    weight: 25,
  },
  {
    id: 'consolation-2',
    name: 'QUÀ MAY MẮN',
    description: 'Quà tặng độc quyền',
    emoji: '🧧',
    tier: 'consolation',
    color: 'from-red-400 via-rose-500 to-red-600',
    glowColor: 'rgba(239, 68, 68, 0.6)',
    weight: 33,
  },
];

export function pickRandomPrize(): Prize {
  const totalWeight = PRIZES.reduce((sum, p) => sum + p.weight, 0);
  let random = Math.random() * totalWeight;
  for (const prize of PRIZES) {
    random -= prize.weight;
    if (random <= 0) return prize;
  }
  return PRIZES[PRIZES.length - 1];
}
