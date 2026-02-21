import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

interface Props {
  label: string;
  value: Date;
  mode: 'date' | 'time';
  onChange: (date: Date) => void;
}

const DateTimeField = ({ label, value, mode, onChange }: Props) => {
  const [show, setShow] = useState(false);

  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={{ marginBottom: 5 }}>{label}</Text>

      <TouchableOpacity
        onPress={() => setShow(true)}
        style={{
          borderWidth: 1,
          padding: 12,
          borderRadius: 8,
        }}
      >
        <Text>
          {mode === 'date'
            ? value?.toDateString()
            : value?.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
        </Text>
      </TouchableOpacity>

      {show && (
        <DateTimePicker
          value={value}
          mode={mode}
          display="default"
          onChange={(event, selectedDate) => {
            setShow(false);
            if (selectedDate) {
              onChange(selectedDate);
            }
          }}
        />
      )}
    </View>
  );
};

export default DateTimeField;
