export type GenderPreference = 'male' | 'female' | 'any';

export type TransportMode = 'flight' | 'train' | 'bus' | 'car';

export interface TravelPlanForm {
  source: string;
  destination: string;

  travelDate: Date;

  departureTimeStart: Date;
  departureTimeEnd: Date;

  arrivalTimeStart: Date;
  arrivalTimeEnd: Date;

  genderPreference: GenderPreference;
  transportMode: TransportMode;
  interests: string[];
}
