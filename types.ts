export enum AcState {
  ON = "ON",
  OFF = "OFF",
}

export enum AcMode {
  COOL = "COOL",
  FAN = "FAN",
}

export enum BooleanState {
  TRUE = "TRUE",
  FALSE = "FALSE",
}

export enum FanState {
  ON = "ON",
  OFF = "OFF",
}

export enum FanLevel {
  ONE = 1,
  TWO = 2,
  THREE = 3,
  FOUR = 4,
  FIVE = 5,
}

export enum OpenCloseState {
  OPEN = "OPEN",
  CLOSE = "CLOSE",
}

export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE",
}

export enum HealthIssue {
  NONE = "NONE",
  ASTHMA = "ASTHMA",
  COPD = "COPD",
  ALLERGY = "ALLERGY",
  SINUSITIS = "SINUSITIS",
}

export enum DayPeriod {
  MORNING = "morning",
  AFTERNOON = "afternoon",
  EVENING = "evening",
  NIGHT = "night",
}

export interface FormData {
  environmentalReadings: {
    indoor: {
      timestamp: string;
      temperature: number | "";
      humidity: number | "";
      co2: number | "";
      voc: number | "";
      pm25: number | "";
      pm10: number | "";
      aqi_co: number | "";
      aqi_co2: number | "";
      aqi_dust: number | "";
      aqi_voc: number | "";
    };
    outdoor: {
      temperature: number | "";
      humidity: number | "";
      voc: number | "";
      pm25: number | "";
      pm10: number | "";
    };
    metaData: {
      season: string;
      day: DayPeriod | "";
      time: string;
      windSpeed: number | "";
      place: string;
    };
  };
  roomInformation: {
    roomName: string;
    description: string;
    length: number | "";
    width: number | "";
    doors: number | "";
    windows: number | "";
    occupancy: number | "";
  };
  appliances: {
    isAcPresent: boolean;
    ac: {
      state: AcState;
      mode: AcMode;
      temperature: number | "";
      hasFilter: BooleanState;
    };
    isCeilingFanPresent: boolean;
    ceilingFan: {
      state: FanState;
      level: FanLevel | "";
    };
    isWindowPresent: boolean;
    window: {
      state: OpenCloseState;
    };
    isDoorPresent: boolean;
    door: {
      state: OpenCloseState;
    };
    isExhaustFanPresent: boolean;
    exhaustFan: {
      state: FanState;
    };
  };
  userProfile: {
    userInfo: {
      userId: string;
      username: string;
      gender: Gender;
      age: number | "";
      healthIssues: HealthIssue;
    };
    questionnaire: {
      question1: string;
      answer1: number | "";
      question2: string;
      answer2: number | "";
      question3: string;
      answer3: string;
      question4: string;
      answer4: number | "";
      question5: string;
      answer5: string;
    };
  };
}