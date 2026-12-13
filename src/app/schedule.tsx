
import { useShiftContext } from '@/context/shift-context';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const shifts = [
  {
    id: 1,
    title: 'Morning cat care',
    date: 'Tomorrow',
    time: '07:00–10:00',
    description: 'Feeding, cleaning and checking the cats.',
    type: 'Regular shift',
  },
  {
    id: 2,
    title: 'Evening feeding',
    date: 'Tomorrow',
    time: '17:00–19:00',
    description: 'Prepare food and feed the cats.',
    type: 'Regular shift',
  },
  {
    id: 3,
    title: 'Adoption visit',
    date: 'Saturday',
    time: '12:00–14:00',
    description: 'Welcome visitors and introduce the cats.',
    type: 'Weekend shift',
  },
  {
    id: 4,
    title: 'Veterinary trip',
    date: 'Monday',
    time: '10:00–12:00',
    description: 'Transport a cat to the veterinary clinic.',
    type: 'Driver required',
  },
  {
    id: 5,
    title: 'Kitten fostering',
    date: 'Flexible',
    time: 'At home',
    description: 'Provide temporary care for kittens.',
    type: 'Home fostering',
  },
];

export default function ScheduleScreen() {
  const {
    joinedShifts,
    toggleSignup,
    getVolunteersNeeded,
    getVolunteerCount,
    getRequiredVolunteers,
  } = useShiftContext();

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.container}>

        
        <Text style={styles.heading}>Volunteer Schedule</Text>

        <Text style={styles.subtitle}>
          Find a shift and help our cats.
        </Text>

        {shifts.map((shift) => {
          const isJoined = joinedShifts.includes(shift.id);
          const volunteersNeeded = getVolunteersNeeded(shift.id);
          const volunteerCount = getVolunteerCount(shift.id);
          const requiredVolunteers = getRequiredVolunteers(shift.id);
          const isFull = volunteersNeeded === 0 && !isJoined;

          return (
            <View key={shift.id} style={styles.card}>
              <Text style={styles.type}>{shift.type}</Text>

              {/* UI-SCH-02 | REQ-SCH-02: Show shift details */}
              <Text style={styles.title}>{shift.title}</Text>

              <Text style={styles.date}>
                {shift.date} · {shift.time}
              </Text>

              <Text style={styles.description}>
                {shift.description}
              </Text>

              {/* Display current volunteer capacity */}
              <Text style={styles.status}>
                {volunteerCount} / {requiredVolunteers} volunteers signed up
              </Text>

              <Text style={styles.availability}>
                {isFull
                  ? 'No places available'
                  : `${volunteersNeeded} ${
                      volunteersNeeded === 1 ? 'place' : 'places'
                    } available`}
              </Text>

              
              <Pressable
                style={[
                  styles.button,
                  isJoined && styles.cancelButton,
                  isFull && styles.disabledButton,
                ]}
                onPress={() => toggleSignup(shift.id)}
                disabled={isFull}
                accessibilityRole="button"
                accessibilityLabel={
                  isJoined
                    ? `Cancel signup for ${shift.title}`
                    : isFull
                      ? `${shift.title} is full`
                      : `Sign up for ${shift.title}`
                }
              >
                <Text style={styles.buttonText}>
                  {isJoined
                    ? 'Cancel signup'
                    : isFull
                      ? 'Shift full'
                      : 'Sign up'}
                </Text>
              </Pressable>
            </View>
          );
        })}

        <Text style={styles.footer}>
          Thank you for supporting our shelter!
        </Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F8F5',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#245B49',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#65736B',
    marginTop: 6,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E2EAE4',
  },
  type: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#527C65',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263A30',
    marginBottom: 6,
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    color: '#245B49',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#65736B',
    lineHeight: 21,
    marginBottom: 12,
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#245B49',
    marginBottom: 5,
  },
  availability: {
    fontSize: 13,
    fontWeight: '600',
    color: '#9A6424',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#245B49',
    padding: 12,
    borderRadius: 9,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#8A5555',
  },
  disabledButton: {
    backgroundColor: '#9AA59E',
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#65736B',
    marginTop: 12,
    marginBottom: 20,
  },
});
