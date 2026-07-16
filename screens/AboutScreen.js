import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  ScrollView,
  View,
  TouchableOpacity,
  Alert,
  StatusBar,
  Linking
} from 'react-native';
import Mailer from 'react-native-mail';

export default function AboutScreen() {
  const [adVisible, setAdVisible] = useState(true);

  const handleEmailPress = () => {
    Mailer.mail(
      {
        subject: 'Geography Quiz App Feedback',
        recipients: ['infinsolutionssa@gmail.com'],
        body: 'Hello,',
        isHTML: true,
      },
      (error, event) => {
        if (error) {
          console.error('Error opening email app:', error);
          Alert.alert('Error', 'No email app is available on this device.');
        }
      }
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={styles.container}>

        <StatusBar hidden={true}/>

        <Text style={styles.title}>About the App</Text>

        <Text style={styles.text}>
          This Geography quiz app is designed specifically for matric learners.
          It includes quizzes covering all core Geography topics, helping learners 
          understand key concepts in a fun, interactive, and engaging way.
        </Text>

        <Text style={styles.text}>
          The app allows learners to study anytime and anywhere using their phone,
          making exam preparation more flexible and effective.
        </Text>

        <Text style={styles.title}>Disclaimer</Text>

        <Text style={styles.text}>
          This app is an independent educational tool created to assist Grade 12 
          learners with Geography revision based on the CAPS curriculum.

          All the quizzes in this app were created using content from the official{" "}
          
          <Text
            style={{ color: 'blue' }}
            onPress={() =>
              Linking.openURL(
                'https://www.education.gov.za/Portals/0/CD/2021%20Exam%20Guidelines/Geography%20GR%2012%20Exam%20Guidelines%202021%20Eng.pdf?ver=2021-05-17-160001-557'
              )
            }
          >
            Examination Guidelines
          </Text>
          .
          
          This app is not affiliated with, endorsed by, or sponsored by the 
          Department of Basic Education (DBE) or any government institution.
        </Text>

        <Text style={styles.title}>Feedback</Text>

        <Text style={styles.text}>
          Your feedback helps us improve the Geography Quiz App. 
          Let us know which topics, quiz types, or features you would like to see 
          added to make learning even better.
        </Text>

        <TouchableOpacity style={styles.button} onPress={handleEmailPress}>
          <Text style={styles.buttonText}>Send Feedback via Email</Text>
        </TouchableOpacity>

        {adVisible && (
          <View style={styles.adContainer}>
            {/* Banner Ad */}
          </View>
        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor:'#f9ece3',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color:'#5a3e2b'
  },

  text: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 26,
    fontFamily: 'sans-serif-condensed-medium',
    color:'#3a2a1f'
  },

  button: {
    backgroundColor: '#a67856',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  adContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
});