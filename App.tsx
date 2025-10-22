import React, { useState, useCallback } from 'react';
import { FormData, AcState, AcMode, BooleanState, FanState, FanLevel, OpenCloseState, Gender, HealthIssue, DayPeriod } from './types';
import {
  AC_STATE_OPTIONS,
  AC_MODE_OPTIONS,
  BOOLEAN_STATE_OPTIONS,
  FAN_STATE_OPTIONS,
  FAN_LEVEL_OPTIONS,
  OPEN_CLOSE_OPTIONS,
  GENDER_OPTIONS,
  HEALTH_ISSUE_OPTIONS,
  AQI_LEVEL_OPTIONS,
  DAY_PERIOD_OPTIONS,
  LIKERT_SCALE_OPTIONS
} from './constants';
import { Section } from './components/Section';
import { Input } from './components/Input';
import { Select } from './components/Select';
import { Checkbox } from './components/Checkbox';

// FIX: Explicitly type `initialApplianceData` to prevent incorrect type inference.
// Without this, properties like `temperature` are inferred as `string` instead of `number | ""`,
// leading to a type error when creating `initialState`.
const initialApplianceData: Pick<FormData['appliances'], 'ac' | 'ceilingFan' | 'window' | 'door' | 'exhaustFan'> = {
  ac: { state: AcState.OFF, mode: AcMode.FAN, temperature: '', hasFilter: BooleanState.FALSE },
  ceilingFan: { state: FanState.OFF, level: '' },
  window: { state: OpenCloseState.CLOSE },
  door: { state: OpenCloseState.CLOSE },
  exhaustFan: { state: FanState.OFF },
};

const initialState: FormData = {
  environmentalReadings: {
    indoor: { timestamp: '', temperature: '', humidity: '', co2: '', voc: '', pm25: '', pm10: '', aqi_co: '', aqi_co2: '', aqi_dust: '', aqi_voc: '' },
    outdoor: { temperature: '', humidity: '', voc: '', pm25: '', pm10: '' },
    metaData: { season: '', day: DayPeriod.MORNING, time: '', windSpeed: '', place: '' },
  },
  roomInformation: { roomName: '', description: '', length: '', width: '', doors: '', windows: '', occupancy: '' },
  appliances: {
    isAcPresent: false,
    isCeilingFanPresent: false,
    isWindowPresent: false,
    isDoorPresent: false,
    isExhaustFanPresent: false,
    ...initialApplianceData,
  },
  userProfile: {
    userInfo: { userId: '', username: '', gender: Gender.MALE, age: '', healthIssues: HealthIssue.NONE },
    questionnaire: { 
      question1: 'How comfortable do you currently feel in your environment?', 
      answer1: '', 
      question2: 'How satisfied are you with the current appliances (AC, Fan)?', 
      answer2: '', 
      question3: 'If you feel any discomfort, what’s the main reason? (e.g., temperature too high, humidity, suffocation)', 
      answer3: '', 
      question4: 'After returning from outdoors how do you feel ?', 
      answer4: '', 
      question5: 'What are the key reasons for comfort/discomfort in the outdoor conditions with compared to indoor conditions?', 
      answer5: '',
    },
  },
};

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(initialState);

  const handleChange = useCallback((path: string, value: any) => {
    setFormData(prev => {
      const keys = path.split('.');
      const newFormData = JSON.parse(JSON.stringify(prev)); // Deep copy
      let current = newFormData;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return newFormData;
    });
  }, []);

  const handleCheckboxChange = useCallback((path: string, isChecked: boolean) => {
    setFormData(prev => {
        const keys = path.split('.'); // ['appliances', 'isAcPresent']
        const newFormData = JSON.parse(JSON.stringify(prev));
        const applianceContainer = newFormData.appliances;
        const applianceFlagKey = keys[1] as keyof typeof applianceContainer;
        
        (applianceContainer as any)[applianceFlagKey] = isChecked;

        if (!isChecked) {
            const applianceKeyRaw = (applianceFlagKey as string).substring(2).replace('Present', '');
            const applianceKey = (applianceKeyRaw.charAt(0).toLowerCase() + applianceKeyRaw.slice(1)) as keyof typeof initialApplianceData;
            
            if (applianceKey in initialApplianceData) {
              applianceContainer[applianceKey] = initialApplianceData[applianceKey];
            }
        }
        
        return newFormData;
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(formData, null, 2)
    )}`;
    const link = document.createElement('a');
    link.href = jsonString;
    link.download = 'formData.json';
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">Comprehensive Data Entry</h1>
          <p className="mt-2 text-lg text-gray-600">Fill out the form below to record all necessary information.</p>
        </header>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Environmental Readings */}
          <Section title="1. Environmental Readings">
            <h3 className="text-lg font-semibold text-gray-700 col-span-full">a) Indoor Devices</h3>
            <Input label="Timestamp" name="environmentalReadings.indoor.timestamp" value={formData.environmentalReadings.indoor.timestamp} onChange={handleChange} placeholder="dd-mm-yyyy hh:mm:ss" />
            <Input label="Temperature" name="environmentalReadings.indoor.temperature" value={formData.environmentalReadings.indoor.temperature} onChange={handleChange} type="number" />
            <Input label="Humidity" name="environmentalReadings.indoor.humidity" value={formData.environmentalReadings.indoor.humidity} onChange={handleChange} type="number" />
            <Input label="CO2" name="environmentalReadings.indoor.co2" value={formData.environmentalReadings.indoor.co2} onChange={handleChange} type="number" />
            <Input label="VOC" name="environmentalReadings.indoor.voc" value={formData.environmentalReadings.indoor.voc} onChange={handleChange} type="number" />
            <Input label="PM2.5" name="environmentalReadings.indoor.pm25" value={formData.environmentalReadings.indoor.pm25} onChange={handleChange} type="number" />
            <Input label="PM10" name="environmentalReadings.indoor.pm10" value={formData.environmentalReadings.indoor.pm10} onChange={handleChange} type="number" />
            <Select label="AQI CO" name="environmentalReadings.indoor.aqi_co" value={formData.environmentalReadings.indoor.aqi_co} onChange={handleChange} options={AQI_LEVEL_OPTIONS} />
            <Select label="AQI CO2" name="environmentalReadings.indoor.aqi_co2" value={formData.environmentalReadings.indoor.aqi_co2} onChange={handleChange} options={AQI_LEVEL_OPTIONS} />
            <Select label="AQI Dust" name="environmentalReadings.indoor.aqi_dust" value={formData.environmentalReadings.indoor.aqi_dust} onChange={handleChange} options={AQI_LEVEL_OPTIONS} />
            <Select label="AQI VOC" name="environmentalReadings.indoor.aqi_voc" value={formData.environmentalReadings.indoor.aqi_voc} onChange={handleChange} options={AQI_LEVEL_OPTIONS} />


            <h3 className="text-lg font-semibold text-gray-700 col-span-full mt-6">b) Outdoor Devices</h3>
            <Input label="Temperature" name="environmentalReadings.outdoor.temperature" value={formData.environmentalReadings.outdoor.temperature} onChange={handleChange} type="number" />
            <Input label="Humidity" name="environmentalReadings.outdoor.humidity" value={formData.environmentalReadings.outdoor.humidity} onChange={handleChange} type="number" />
            <Input label="VOC" name="environmentalReadings.outdoor.voc" value={formData.environmentalReadings.outdoor.voc} onChange={handleChange} type="number" />
            <Input label="PM2.5" name="environmentalReadings.outdoor.pm25" value={formData.environmentalReadings.outdoor.pm25} onChange={handleChange} type="number" />
            <Input label="PM10" name="environmentalReadings.outdoor.pm10" value={formData.environmentalReadings.outdoor.pm10} onChange={handleChange} type="number" />
            
            <h3 className="text-lg font-semibold text-gray-700 col-span-full mt-6">c) Meta Data</h3>
            <Input label="Season" name="environmentalReadings.metaData.season" value={formData.environmentalReadings.metaData.season} onChange={handleChange} />
            <Select label="Day Period" name="environmentalReadings.metaData.day" value={formData.environmentalReadings.metaData.day} onChange={handleChange} options={DAY_PERIOD_OPTIONS} />
            <Input label="Time" name="environmentalReadings.metaData.time" value={formData.environmentalReadings.metaData.time} onChange={handleChange} type="time" />
            <Input label="Wind Speed" name="environmentalReadings.metaData.windSpeed" value={formData.environmentalReadings.metaData.windSpeed} onChange={handleChange} type="number" />
            <Input label="Place" name="environmentalReadings.metaData.place" value={formData.environmentalReadings.metaData.place} onChange={handleChange} />
          </Section>

          {/* Section 2: Room Information */}
          <Section title="2. Room Information">
            <h3 className="text-lg font-semibold text-gray-700 col-span-full">a) Room Details</h3>
            <Input label="Room Name" name="roomInformation.roomName" value={formData.roomInformation.roomName} onChange={handleChange} />
            <Input label="Room Description" name="roomInformation.description" value={formData.roomInformation.description} onChange={handleChange} className="md:col-span-2"/>
            <Input label="Room Length (m)" name="roomInformation.length" value={formData.roomInformation.length} onChange={handleChange} type="number" />
            <Input label="Room Width (m)" name="roomInformation.width" value={formData.roomInformation.width} onChange={handleChange} type="number" />
            <Input label="No. of Doors" name="roomInformation.doors" value={formData.roomInformation.doors} onChange={handleChange} type="number" />
            <Input label="No. of Windows" name="roomInformation.windows" value={formData.roomInformation.windows} onChange={handleChange} type="number" />
            <Input label="Occupancy" name="roomInformation.occupancy" value={formData.roomInformation.occupancy} onChange={handleChange} type="number" />
          </Section>

          {/* Section 3: Appliances */}
          <Section title="3. Appliances">
            <div className="col-span-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-4">
              <Checkbox label="AC" name="appliances.isAcPresent" checked={formData.appliances.isAcPresent} onChange={handleCheckboxChange} />
              <Checkbox label="Ceiling Fan" name="appliances.isCeilingFanPresent" checked={formData.appliances.isCeilingFanPresent} onChange={handleCheckboxChange} />
              <Checkbox label="Window" name="appliances.isWindowPresent" checked={formData.appliances.isWindowPresent} onChange={handleCheckboxChange} />
              <Checkbox label="Door" name="appliances.isDoorPresent" checked={formData.appliances.isDoorPresent} onChange={handleCheckboxChange} />
              <Checkbox label="Exhaust Fan" name="appliances.isExhaustFanPresent" checked={formData.appliances.isExhaustFanPresent} onChange={handleCheckboxChange} />
            </div>

            {formData.appliances.isAcPresent && (
              <div className="contents">
                <div className="col-span-full mt-4 pt-4 border-t border-gray-200" />
                <h3 className="text-lg font-semibold text-gray-700 col-span-full">a) AC Information</h3>
                <Select label="AC State" name="appliances.ac.state" value={formData.appliances.ac.state} onChange={handleChange} options={AC_STATE_OPTIONS} />
                <Select label="AC Mode" name="appliances.ac.mode" value={formData.appliances.ac.mode} onChange={handleChange} options={AC_MODE_OPTIONS} />
                <Input label="AC Temperature" name="appliances.ac.temperature" value={formData.appliances.ac.temperature} onChange={handleChange} type="number" />
                <Select label="Has Filter" name="appliances.ac.hasFilter" value={formData.appliances.ac.hasFilter} onChange={handleChange} options={BOOLEAN_STATE_OPTIONS} />
              </div>
            )}
            
            {formData.appliances.isCeilingFanPresent && (
              <div className="contents">
                <div className="col-span-full mt-4 pt-4 border-t border-gray-200" />
                <h3 className="text-lg font-semibold text-gray-700 col-span-full">b) Ceiling Fan Information</h3>
                <Select label="Ceiling Fan State" name="appliances.ceilingFan.state" value={formData.appliances.ceilingFan.state} onChange={handleChange} options={FAN_STATE_OPTIONS} />
                <Select label="Ceiling Fan Level" name="appliances.ceilingFan.level" value={formData.appliances.ceilingFan.level} onChange={handleChange} options={FAN_LEVEL_OPTIONS} />
              </div>
            )}

            {formData.appliances.isWindowPresent && (
              <div className="contents">
                <div className="col-span-full mt-4 pt-4 border-t border-gray-200" />
                <h3 className="text-lg font-semibold text-gray-700 col-span-full">c) Window Information</h3>
                <Select label="Window State" name="appliances.window.state" value={formData.appliances.window.state} onChange={handleChange} options={OPEN_CLOSE_OPTIONS} />
              </div>
            )}

            {formData.appliances.isDoorPresent && (
              <div className="contents">
                <div className="col-span-full mt-4 pt-4 border-t border-gray-200" />
                <h3 className="text-lg font-semibold text-gray-700 col-span-full">d) Door Information</h3>
                <Select label="Door State" name="appliances.door.state" value={formData.appliances.door.state} onChange={handleChange} options={OPEN_CLOSE_OPTIONS} />
              </div>
            )}
            
            {formData.appliances.isExhaustFanPresent && (
              <div className="contents">
                <div className="col-span-full mt-4 pt-4 border-t border-gray-200" />
                <h3 className="text-lg font-semibold text-gray-700 col-span-full">e) Exhaust Fan Information</h3>
                <Select label="Exhaust Fan State" name="appliances.exhaustFan.state" value={formData.appliances.exhaustFan.state} onChange={handleChange} options={FAN_STATE_OPTIONS} />
              </div>
            )}
          </Section>

          {/* Section 4: User Profile */}
          <Section title="4. User Profile">
            <h3 className="text-lg font-semibold text-gray-700 col-span-full">a) User Information</h3>
            <Input label="User ID" name="userProfile.userInfo.userId" value={formData.userProfile.userInfo.userId} onChange={handleChange} />
            <Input label="Username" name="userProfile.userInfo.username" value={formData.userProfile.userInfo.username} onChange={handleChange} />
            <Select label="Gender" name="userProfile.userInfo.gender" value={formData.userProfile.userInfo.gender} onChange={handleChange} options={GENDER_OPTIONS} />
            <Input label="Age" name="userProfile.userInfo.age" value={formData.userProfile.userInfo.age} onChange={handleChange} type="number" />
            <Select label="Health Issues" name="userProfile.userInfo.healthIssues" value={formData.userProfile.userInfo.healthIssues} onChange={handleChange} options={HEALTH_ISSUE_OPTIONS} className="md:col-span-2" />

            <h3 className="text-lg font-semibold text-gray-700 col-span-full mt-6">b) Questionnaire</h3>
            <Input label="Question 1" name="userProfile.questionnaire.question1" value={formData.userProfile.questionnaire.question1} onChange={handleChange} readOnly className="col-span-full" />
            <Select label="Answer 1 (1=Discomfort, 5=Very Comfortable)" name="userProfile.questionnaire.answer1" value={formData.userProfile.questionnaire.answer1} onChange={handleChange} options={LIKERT_SCALE_OPTIONS} className="col-span-full" />
            
            <Input label="Question 2" name="userProfile.questionnaire.question2" value={formData.userProfile.questionnaire.question2} onChange={handleChange} readOnly className="col-span-full" />
            <Select label="Answer 2 (1=Unsatisfied, 5=Very Satisfied)" name="userProfile.questionnaire.answer2" value={formData.userProfile.questionnaire.answer2} onChange={handleChange} options={LIKERT_SCALE_OPTIONS} className="col-span-full" />
            
            <Input label="Question 3" name="userProfile.questionnaire.question3" value={formData.userProfile.questionnaire.question3} onChange={handleChange} readOnly className="col-span-full" />
            <Input label="Answer 3" name="userProfile.questionnaire.answer3" value={formData.userProfile.questionnaire.answer3} onChange={handleChange} className="col-span-full" />
            
            <Input label="Question 4" name="userProfile.questionnaire.question4" value={formData.userProfile.questionnaire.question4} onChange={handleChange} readOnly className="col-span-full" />
            <Select label="Answer 4 (1=Lowest, 5=Highest)" name="userProfile.questionnaire.answer4" value={formData.userProfile.questionnaire.answer4} onChange={handleChange} options={LIKERT_SCALE_OPTIONS} className="col-span-full" />
            
            <Input label="Question 5" name="userProfile.questionnaire.question5" value={formData.userProfile.questionnaire.question5} onChange={handleChange} readOnly className="col-span-full" />
            <Input label="Answer 5" name="userProfile.questionnaire.answer5" value={formData.userProfile.questionnaire.answer5} onChange={handleChange} className="col-span-full" />
          </Section>

          <div className="flex justify-end pt-4">
            <button type="submit" className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200">
              Submit and Download JSON
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default App;