import React from 'react';
import {
  StyleSheet,
  Text,
  ScrollView,
  View,
  TouchableOpacity,
  Linking,
  Image,
  Alert
} from 'react-native';

export default function OtherAppsScreen() {

  const otherApps = [
    {
      name: "QuizMate : Life Sciences Gr12",
      description: "Practice and revise Life Sciences effectively with interactive quizzes.",
      url: "https://play.google.com/store/apps/details?id=com.jorgebrown.LFSCQuiz",
      logo: require('../assets/QuizMateLFSC.png')
    },
    
     {
      name: "Tourism Grade 12 Quizzes",
      description: "Practice and revise Life Sciences effectively with interactive quizzes.",
      url: "https://play.google.com/store/apps/details?id=com.tourismquiz&pcampaignid=web_share",
      logo: require('../assets/Tourism.png')
    },
    
    
    // Add more apps here if needed
  ];

  const openAppStore = async (url) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Cannot open link", "This device cannot open the store page.");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to open the link.");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Other Apps</Text>

        {otherApps.map((app, index) => (
          <TouchableOpacity
            key={index}
            style={styles.appCard}
            onPress={() => openAppStore(app.url)}
            activeOpacity={0.8}
            android_ripple={{ color: "#ddd" }}
          >
            <View style={styles.cardContent}>
              {app.logo && (
                <Image source={app.logo} style={styles.appIcon} />
              )}
              <View style={styles.textContainer}>
                <Text style={styles.appName}>{app.name}</Text>
                <Text style={styles.appDescription}>{app.description}</Text>
              </View>
            </View>


          </TouchableOpacity>



        ))}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
  },

  appCard: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },

  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  appIcon: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 15,
  },

  textContainer: {
    flex: 1, // makes text take remaining space
  },

  appName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  appDescription: {
    fontSize: 14,
    lineHeight: 20,
  }
});