export interface Team {
  id: string;
  name: string;
  iso2: string;
  flag: string;
  code: string;
}

export interface Match {
  id: string;
  home: Team;
  away: Team;
  kickoff: string;
  kickoffAt?: string;
  group: string;
  venue?: string;
}

export type PredictionSide = 'home' | 'draw' | 'away';

export interface UserBet {
  matchId: string;
  prediction: PredictionSide;
  punishment: string;
}

export interface ProphecyResult {
  prophecyText: string;
  confidence: number;
}
