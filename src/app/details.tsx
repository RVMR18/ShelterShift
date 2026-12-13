
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function DetailsScreen() {
  return (
    <ScrollView style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.heading}>Cat Care Details</Text>
        <Text style={styles.subtitle}>
          Important information for our volunteers.
        </Text>

        
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🐱 Cat care notes</Text>

          <View style={styles.note}>
            <Text style={styles.catName}>Miro</Text>
            <Text style={styles.description}>
              Miro may bite when frightened. Approach calmly
              and allow him time to become comfortable.
            </Text>
          </View>

          <View style={styles.note}>
            <Text style={styles.catName}>Pätkä</Text>
            <Text style={styles.description}>
              Pätkä needs medication at 18:00.
            </Text>
          </View>
        </View>

        
        <View style={styles.warningCard}>
          <Text style={styles.sectionTitle}>⚠️ Medication safety</Text>
          <Text style={styles.description}>
            Only trained and authorised volunteers may
            administer medication.
          </Text>
          <Text style={styles.description}>
            New volunteers must not give medication alone.
            Contact the shelter coordinator if you need help.
          </Text>
        </View>

        
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🚗 Veterinary trips</Text>

          <Text style={styles.description}>
            This shift requires a volunteer who can drive a car.
          </Text>

          <Text style={styles.catName}>Before leaving</Text>
          <Text style={styles.description}>
            • Confirm which cat needs transport.
          </Text>
          <Text style={styles.description}>
            • Check that a suitable cat carrier is available.
          </Text>
          <Text style={styles.description}>
            • Confirm the veterinary clinic address with
            the shelter coordinator.
          </Text>
          <Text style={styles.description}>
            • Secure the carrier safely in the vehicle.
          </Text>
        </View>

        <Text style={styles.footer}>
          Thank you for taking good care of our cats ❤️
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
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2EAE4',
  },
  warningCard: {
    backgroundColor: '#FFF7E9',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EBD8B5',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#245B49',
    marginBottom: 14,
  },
  note: {
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDE9',
    paddingBottom: 12,
    marginBottom: 12,
  },
  catName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263A30',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#53645A',
    lineHeight: 22,
    marginBottom: 8,
  },
  footer: {
    textAlign: 'center',
    color: '#65736B',
    marginTop: 10,
  },
});
