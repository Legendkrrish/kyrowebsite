import { Division } from '@/types';
import { PLAYERS } from './players';

export const DIVISIONS: Division[] = [
  {
    id: 'bgmi',
    name: 'KYRO BGMI',
    gameTitle: 'BATTLEGROUNDS MOBILE INDIA',
    status: 'TRIALS ACTIVE',
    tier: 'PRO CIRCUIT',
    winRate: '52.5%',
    ranking: 'BGIS / BMPS CONTENDERS',
    trophies: 0,
    description:
      'The official competitive championship roster of KYRO ESPORTS for Battlegrounds Mobile India. Tactical zone control, disciplined mechanical trades, and aggressive assault execution across national circuits.',
    bannerImage: '',
    players: PLAYERS.filter(
      (p) =>
        p.division === 'bgmi' ||
        p.division === 'bgmi-boys' ||
        p.division === 'bgmi-girls' ||
        p.division === 'boys' ||
        p.division === 'girls'
    ),
  },
  {
    id: 'freefire',
    name: 'KYRO FREE FIRE',
    gameTitle: 'FREE FIRE MAX',
    status: 'TRIALS ACTIVE',
    tier: 'NATIONAL LEAGUE',
    winRate: '53.0%',
    ranking: 'FFWS / FFIC CONTENDERS',
    trophies: 0,
    description:
      'The official competitive championship roster of KYRO ESPORTS for Free Fire MAX. Lightning Gloo Wall placement, rapid close-quarter rush aggression, and disciplined end-game placement.',
    bannerImage: '',
    players: PLAYERS.filter(
      (p) =>
        p.division === 'freefire' ||
        p.division === 'ff-boys' ||
        p.division === 'ff-girls'
    ),
  },
];