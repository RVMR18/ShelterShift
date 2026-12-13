
import { useShiftContext } from '@/context/shift-context';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const shifts = [
  { id: 1, title: 'Morning cat care' },
  { id: 2, title: 'Evening feeding' },
  { id: 3, title: 'Adoption visit' },
  { id: 4, title: 'Veterinary trip' },
  { id: 5, title: 'Kitten fostering' },
];

export default function HomeScreen() {
  const {
    joinedShifts,
    toggleSignup,
    getVolunteersNeeded,
  } = useShiftContext();

  const morningJoined = joinedShifts.includes(1);
  const morningNeeded = getVolunteersNeeded(1);

  const eveningJoined = joinedShifts.includes(2);
  const eveningNeeded = getVolunteersNeeded(2);

  
  const totalPlacesNeeded = shifts.reduce(
    (total, shift) =>
      total + getVolunteersNeeded(shift.id),
    0
  );

  
  const shiftTypesNeedingHelp = shifts.filter(
    (shift) => getVolunteersNeeded(shift.id) > 0
  ).length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        {/* Header */}
        <Text style={styles.logo}>ShelterShift 🐾</Text>
        <Text style={styles.welcome}>Hello, volunteer!</Text>
        <Text style={styles.subtitle}>
          Let's make every cat's day better.
        </Text>

        
        <View style={styles.summaryCard}>
          <Text style={styles.cardTitle}>Your volunteer activity</Text>

          <Text style={styles.number}>
            You joined {joinedShifts.length} of 5 shift types
          </Text>

          <Text style={styles.muted}>
            {totalPlacesNeeded === 0
              ? 'All volunteer places are filled.'
              : `${totalPlacesNeeded} volunteer ${totalPlacesNeeded === 1 ? 'place' : 'places'
              } still need coverage.`}
          </Text>
        </View>

        
        <View style={styles.warningCard}>
          <Text style={styles.warningTitle}>
            ⚠️ Shifts needing volunteers
          </Text>

          {totalPlacesNeeded === 0 ? (
            <Text style={styles.warningText}>
              All shift types currently have enough volunteers.
            </Text>
          ) : (
            <>
              <Text style={styles.warningText}>
                {shiftTypesNeedingHelp} shift types still need volunteers:
              </Text>

              {shifts
                .filter(
                  (shift) => getVolunteersNeeded(shift.id) > 0
                )
                .map((shift) => (
                  <Text key={shift.id} style={styles.warningText}>
                    • {shift.title} – {getVolunteersNeeded(shift.id)}{' '}
                    {getVolunteersNeeded(shift.id) === 1
                      ? 'volunteer'
                      : 'volunteers'} needed
                  </Text>
                ))}
            </>
          )}
        </View>

        
        <Text style={styles.sectionTitle}>Upcoming shifts</Text>

        
        <View style={styles.shiftCard}>
          <View style={styles.shiftInfo}>
            <Text style={styles.shiftName}>Morning cat care</Text>
            <Text style={styles.muted}>Tomorrow · 07:00–10:00</Text>

            <Text style={styles.status}>
              {morningNeeded === 0
                ? 'Shift fully covered'
                : `${morningNeeded} ${morningNeeded === 1 ? 'volunteer' : 'volunteers'
                } needed`}
            </Text>
          </View>

          <Pressable
            style={[
              styles.button,
              morningJoined && styles.joinedButton,
            ]}
            onPress={() => toggleSignup(1)}
            accessibilityRole="button"
            accessibilityLabel={
              morningJoined
                ? 'Cancel morning shift signup'
                : 'Sign up for morning cat care'
            }
          >
            <Text style={styles.buttonText}>
              {morningJoined ? 'Joined ✓' : 'Sign up'}
            </Text>
          </Pressable>
        </View>

        
        <View style={styles.shiftCard}>
          <View style={styles.shiftInfo}>
            <Text style={styles.shiftName}>Evening cat care</Text>
            <Text style={styles.muted}>Tomorrow · 17:00–19:00</Text>

            <Text style={styles.status}>
              {eveningNeeded === 0
                ? 'Shift fully covered'
                : `${eveningNeeded} ${eveningNeeded === 1 ? 'volunteer' : 'volunteers'
                } needed`}
            </Text>
          </View>

          <Pressable
            style={[
              styles.button,
              morningJoined && false ? styles.joinedButton : null,
              eveningJoined && styles.joinedButton,
            ]}
            onPress={() => toggleSignup(2)}
            accessibilityRole="button"
            accessibilityLabel={
              eveningJoined
                ? 'Cancel evening shift signup'
                : 'Sign up for evening cat care'
            }
          >
            <Text style={styles.buttonText}>
              {eveningJoined ? 'Joined ✓' : 'Sign up'}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>
          Thank you for caring for our cats ❤️
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8F5',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  logo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#245B49',
    marginBottom: 24,
  },
  welcome: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#26352D',
  },
  subtitle: {
    fontSize: 15,
    color: '#68756D',
    marginTop: 6,
    marginBottom: 24,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#26352D',
  },
  number: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#245B49',
    marginTop: 12,
  },
  muted: {
    fontSize: 14,
    color: '#68756D',
    marginTop: 6,
  },
  warningCard: {
    backgroundColor: '#FFF2DF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 24,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#80501B',
    marginBottom: 10,
  },
  warningText: {
    fontSize: 14,
    color: '#80501B',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#26352D',
    marginBottom: 12,
  },
  shiftCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shiftInfo: {
    flex: 1,
    marginRight: 8,
  },
  shiftName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#26352D',
  },
  status: {
    fontSize: 13,
    color: '#B36B25',
    marginTop: 8,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#245B49',
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 9,
  },
  joinedButton: {
    backgroundColor: '#477B65',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#68756D',
    marginTop: 24,
    fontSize: 14,
  },
});
