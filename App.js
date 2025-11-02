import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Linking,
  Dimensions,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function App() {
  const openLink = (url) => {
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) Linking.openURL(url);
        else console.log("Can't open URL:", url);
      })
      .catch((err) => console.error('An error occurred', err));
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4A90E2', '#50C9C3']}>
        <View style={styles.card}>
          <Image source={require('./assets/profile.jpeg')} style={styles.image} />
          <Text style={styles.name}>Raul Smith</Text>
          <Text style={styles.title}>Frontend Developer</Text>
          <Text style={styles.bio}>
            I design and build responsive web and mobile experiences using React,
            React Native, and modern front-end tools.
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, styles.rowButton, { backgroundColor: '#0077B5' }]}
              onPress={() => openLink('https://www.linkedin.com/in/raul-smith-6256215a/')}
            >
              <FontAwesome name="linkedin" size={18} color="#fff" />
              <Text style={styles.buttonText}>LinkedIn</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.rowButton, { backgroundColor: '#333' }]}
              onPress={() => openLink('https://github.com/raulsmith12')}
            >
              <FontAwesome name="github" size={18} color="#fff" />
              <Text style={styles.buttonText}>GitHub</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.portfolioButton]}
            onPress={() => openLink('https://galacticdigitalstudios.com')}
            >
            <FontAwesome name="globe" size={18} color="#fff" />
            <Text style={styles.buttonText}>Portfolio</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EAEAEA',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    width: width * 0.85,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  title: {
    fontSize: 16,
    color: '#555',
    marginVertical: 5,
  },
  bio: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    marginVertical: 10,
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 10,
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  rowButton: {
    flex: 1,
    marginHorizontal: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
  portfolioButton: {
    backgroundColor: '#006',
    width: '100%',
    marginTop: 10,
  },
});
