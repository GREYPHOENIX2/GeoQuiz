import { View, Text, TouchableOpacity, ScrollView,Alert,ActivityIndicator,StatusBar } from 'react-native';
import { Quiz_Config } from '../Questions/Quiz_Config';
import { showRewardedAdForQuiz } from './RewardedAd';
import styles from './styles';
import { useState, useEffect,useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';



import { BannerAd, BannerAdSize, TestIds, useForeground } from 'react-native-google-mobile-ads';

import LinearGradient from 'react-native-linear-gradient';


export default function QuizOption({ navigation, route }) {


  
 //const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : 'ca-app-pub-2947201077881052/7805830252';

        const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : TestIds.ADAPTIVE_BANNER;

         const bannerRef = useRef(null);

  const { Topic } = route.params;
  const topicData = Quiz_Config[Topic];

  const [unlockedQuizzes, setUnlockedQuizzes] = useState({});
  const [loading,setLoading] = useState(false)

  useEffect(() => {
    checkUnlocks();
  }, []);

  

  const checkUnlocks = async () => {
    const updatedUnlocks = {};

    for (let quizKey of topicData.quizzes) {
      const storedTime = await AsyncStorage.getItem(`quiz_unlock_${quizKey}`);

      if (storedTime) {
        const expiryTime = parseInt(storedTime, 10);

        if (Date.now() < expiryTime) {
          updatedUnlocks[quizKey] = true;
        } else {
          await AsyncStorage.removeItem(`quiz_unlock_${quizKey}`);
        }
      }
    }

    setUnlockedQuizzes(updatedUnlocks);
  };

  const handleUnlockQuiz = (quizKey) => {
    setUnlockedQuizzes(prev => ({ ...prev, [quizKey]: true }));
    navigation.navigate("QuizScreen", { Quiz: quizKey });
  };

  return (
    <View style={styles.container}>

      <StatusBar hidden={true}/>



        {loading && (
    <View style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.3)', // semi-transparent
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    }}>
      <ActivityIndicator size="large" color="#ffffff" />
      <Text style={{ color: 'white', marginTop: 10, fontSize: 25 }}>
        Loading Ad...
      </Text>
    </View>
  )}

      
      <ScrollView>

        {topicData.quizzes.map((quizkey, index) => {
          const isLocked = index >= 30;
          const unlocked = unlockedQuizzes[quizkey] || !isLocked;

          return (
            <TouchableOpacity
              key={quizkey}
              //style={styles.Button}
                 style={{ borderRadius: 12, marginVertical: 6, overflow: 'hidden' }} // important!
              onPress={() => {

                if (unlocked) {
                  navigation.navigate("QuizScreen", { Quiz: quizkey });
                } else {
                
                  Alert.alert(

              "Unlock Quiz",
              "Watch a short ad to unlock this quiz 😉",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Watch Ad",
                 onPress: () => {
                    setLoading(true); // show spinner
                    showRewardedAdForQuiz(
                      quizkey,
                      handleUnlockQuiz,
                      () => setLoading(false) // hide spinner when ad is loaded
                    );
}
                }
              ]
);
                }

              }}
            >






              <LinearGradient
                  colors={unlocked ? ['#8b5e3c', '#a67856'] : ['#a0a0a0', '#808080']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={{
                    padding: 15,
                    borderRadius: 12, // same as TouchableOpacity
                    alignItems: 'center',
                    justifyContent: 'center',
                    //width: '100%',
                    width:320,
                    height:80,
    }}
  >


              <Text style={styles.text}>
                Quiz {index + 1} {unlocked ? "" : "🔒"}


                
              </Text>


              

              {!unlocked && (
                  <Text style={styles.btnReward}>
                    Watch a Rewarded ad to unlock the quiz
                  </Text>
)}

              </LinearGradient>
            </TouchableOpacity>
          );
        })}

      </ScrollView>
        <View style={styles.Dummy}>
        
      </View>

       <View>

                     <BannerAd ref={bannerRef} unitId={adUnitId} size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} /> 
  


                </View>
    </View>
  );
}
