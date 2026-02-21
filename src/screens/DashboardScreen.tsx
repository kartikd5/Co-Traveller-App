import React from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { Picker } from '@react-native-picker/picker';
import { TravelPlanForm } from '../types/travel';
import DateTimeField from '../components/DateTimeField';

const INTEREST_OPTIONS = [
  'Adventure',
  'Food',
  'Photography',
  'Backpacking',
  'Luxury',
];

const DashboardScreen = () => {
  const {
    control,
    handleSubmit,
    setValue,
    watch,
  } = useForm<TravelPlanForm>({
    defaultValues: {
      source: '',
      destination: '',
      travelDate: new Date(),

      departureTimeStart: new Date(),
      departureTimeEnd: new Date(),

      arrivalTimeStart: new Date(),
      arrivalTimeEnd: new Date(),

      genderPreference: 'any',
      transportMode: 'flight',
      interests: [],
    },
  });

  const selectedInterests = watch('interests');

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setValue(
        'interests',
        selectedInterests.filter(i => i !== interest)
      );
    } else {
      setValue('interests', [...selectedInterests, interest]);
    }
  };

  const onSubmit = (data: TravelPlanForm) => {
    console.log('Form Data:', data);

    // TODO: call API here
    // api.post('/travel/match', data)
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Find your buddy</Text>

      {/* Source */}
      <Controller
        control={control}
        name="source"
        rules={{ required: 'Source is required' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Source"
            style={styles.input}
            value={value}
            onChangeText={onChange}
          />
        )}
      />

      {/* Destination */}
      <Controller
        control={control}
        name="destination"
        rules={{ required: 'Destination is required' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Destination"
            style={styles.input}
            value={value}
            onChangeText={onChange}
          />
        )}
      />

      <Controller
        control={control}
        name="travelDate"
        render={({ field: { value, onChange } }) => (
          <DateTimeField
            label="Travel Date"
            value={value}
            mode="date"
            onChange={onChange}
          />
        )}
      />

      <Text style={styles.sectionTitle}>Departure Time Range</Text>

      <Controller
        control={control}
        name="departureTimeStart"
        render={({ field: { value, onChange } }) => (
          <DateTimeField
            label="Departure From"
            value={value}
            mode="time"
            onChange={onChange}
          />
        )}
      />

      <Controller
        control={control}
        name="departureTimeEnd"
        render={({ field: { value, onChange } }) => (
          <DateTimeField
            label="Departure To"
            value={value}
            mode="time"
            onChange={onChange}
          />
        )}
      />

      <Text style={styles.sectionTitle}>Arrival Time Range</Text>

      <Controller
        control={control}
        name="arrivalTimeStart"
        render={({ field: { value, onChange } }) => (
          <DateTimeField
            label="Arrival From"
            value={value}
            mode="time"
            onChange={onChange}
          />
        )}
      />

      <Controller
        control={control}
        name="arrivalTimeEnd"
        render={({ field: { value, onChange } }) => (
          <DateTimeField
            label="Arrival To"
            value={value}
            mode="time"
            onChange={onChange}
          />
        )}
      />

      {/* Gender Preference */}
      <Text style={styles.label}>Gender Preference</Text>
      <Controller
        control={control}
        name="genderPreference"
        render={({ field: { onChange, value } }) => (
          <Picker selectedValue={value} onValueChange={onChange}>
            <Picker.Item label="Any" value="any" />
            <Picker.Item label="Male" value="male" />
            <Picker.Item label="Female" value="female" />
          </Picker>
        )}
      />

      {/* Transport Mode */}
      <Text style={styles.label}>Mode of Transport</Text>
      <Controller
        control={control}
        name="transportMode"
        render={({ field: { onChange, value } }) => (
          <Picker selectedValue={value} onValueChange={onChange}>
            <Picker.Item label="Flight" value="flight" />
            <Picker.Item label="Train" value="train" />
            <Picker.Item label="Bus" value="bus" />
            <Picker.Item label="Car" value="car" />
          </Picker>
        )}
      />

      {/* Interests */}
      <Text style={styles.label}>Interests</Text>
      <View style={styles.interestContainer}>
        {INTEREST_OPTIONS.map(interest => (
          <TouchableOpacity
            key={interest}
            style={[
              styles.interestChip,
              selectedInterests.includes(interest) &&
                styles.selectedChip,
            ]}
            onPress={() => toggleInterest(interest)}
          >
            <Text>{interest}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button title="Find Matching Posts" onPress={handleSubmit(onSubmit)} />
    </ScrollView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  label: {
    marginTop: 10,
    marginBottom: 5,
    fontWeight: '600',
  },
  interestContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  interestChip: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 20,
    margin: 5,
  },
  selectedChip: {
    backgroundColor: '#d0e8ff',
  },
  sectionTitle: {
    marginTop: 20,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
