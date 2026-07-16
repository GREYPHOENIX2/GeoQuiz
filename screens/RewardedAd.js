import { Alert } from "react-native";
import { RewardedAd, RewardedAdEventType, TestIds } from "react-native-google-mobile-ads";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Duration in milliseconds (e.g., 5 seconds for testing)
const UNLOCK_DURATION = 5000000000000000000; 

/**
 * Shows a rewarded ad for a quiz and unlocks it when finished.
 * @param {string} quizKey - The quiz to unlock
 * @param {function} onUnlock - Callback when quiz is unlocked
 * @param {function} onAdStart - Callback when the ad starts showing
 */
export const showRewardedAdForQuiz = (quizKey, onUnlock, onAdStart) => {
  //const ad = RewardedAd.createForAdRequest(TestIds.REWARDED);
   const ad = RewardedAd.createForAdRequest('ca-app-pub-2947201077881052/5490052869');

  // When user finishes watching
  ad.addAdEventListener(RewardedAdEventType.EARNED_REWARD, async () => {
    const expiryTime = Date.now() + UNLOCK_DURATION;

    try {
      await AsyncStorage.setItem(
        `quiz_unlock_${quizKey}`,
        expiryTime.toString()
      );
    } catch (e) {
      console.log("Error saving unlock time:", e);
    }

    Alert.alert("Unlocked!", "Quiz unlocked 😊");

    if (onUnlock) {
      onUnlock(quizKey);
    }
  });

  // When ad is loaded, hide the spinner and show the ad
  ad.addAdEventListener(RewardedAdEventType.LOADED, () => {
    if (onAdStart) onAdStart(); // notify component to hide spinner
    ad.show();
  });

  ad.load(); // start loading the ad
};
