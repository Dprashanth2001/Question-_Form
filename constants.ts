import { AcState, AcMode, BooleanState, FanState, FanLevel, OpenCloseState, Gender, HealthIssue, DayPeriod } from './types';

export const AC_STATE_OPTIONS = Object.values(AcState);
export const AC_MODE_OPTIONS = Object.values(AcMode);
export const BOOLEAN_STATE_OPTIONS = Object.values(BooleanState);
export const FAN_STATE_OPTIONS = Object.values(FanState);
export const FAN_LEVEL_OPTIONS = Object.values(FanLevel).filter(v => typeof v === 'number') as number[];
export const OPEN_CLOSE_OPTIONS = Object.values(OpenCloseState);
export const GENDER_OPTIONS = Object.values(Gender);
export const HEALTH_ISSUE_OPTIONS = Object.values(HealthIssue);
export const AQI_LEVEL_OPTIONS = [1, 2, 3, 4, 5, 6];
export const DAY_PERIOD_OPTIONS = Object.values(DayPeriod);
export const LIKERT_SCALE_OPTIONS = [1, 2, 3, 4, 5];
