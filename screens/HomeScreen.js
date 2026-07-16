
import { StyleSheet, Text, View ,TouchableOpacity,ScrollView,StatusBar} from 'react-native';

import { BannerAd, BannerAdSize, TestIds, useForeground } from 'react-native-google-mobile-ads';
import { useRef } from 'react';
import styles from './styles';

//adb reverse tcp:8081 tcp:8081
// npx expo start --localhost

import LinearGradient from 'react-native-linear-gradient';

//GeoQuizPhoenix .jsk password 
export default function HomeScreen( { navigation }) {




  
   //const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : 'ca-app-pub-2947201077881052/7805830252';

        const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : TestIds.ADAPTIVE_BANNER;


         const bannerRef = useRef(null);



  return (
    <View style={styles.container}>
      
              <StatusBar hidden={true}/>


      
      <ScrollView>

        

      
     

      <TouchableOpacity style={styles.Button} onPress={()=> navigation.navigate("QuizOption",{ Topic:"ClimateWeather"})}>

        <Text style={styles.text}>
          Climate and Weather
        </Text>
      </TouchableOpacity>


       <TouchableOpacity style={styles.Button} onPress={()=> navigation.navigate("QuizOption",{ Topic:"Geomorphology"})}>

        <Text style={styles.text}>
          Geomorphology
        </Text>
      </TouchableOpacity>



      
      <TouchableOpacity style={styles.Button} onPress={()=> navigation.navigate("QuizOption",{ Topic:"DevelopmentGeography"})}>

        <Text style={styles.text}>
          Development Geography
        </Text>
      </TouchableOpacity>


       <TouchableOpacity style={styles.Button} onPress={()=> navigation.navigate("QuizOption",{ Topic:"SettlementGeography"})}>

        <Text style={styles.text}>
          Settlement Geography
        </Text>
      </TouchableOpacity>




      <TouchableOpacity style={styles.Button} onPress={()=> navigation.navigate("QuizOption",{ Topic:"EconomicGeography"})}>

        <Text style={styles.text}>
         Economic Geography
        </Text>
      </TouchableOpacity>


       <TouchableOpacity style={styles.Button} onPress={()=> navigation.navigate("QuizOption",{ Topic:"ResourcesSustainability"})}>

        <Text style={styles.text}>
          Resources and Sustainability
        </Text>
      </TouchableOpacity>





      <View style={styles.Dummy}>
        
      </View>





     </ScrollView>

      <View>

                     <BannerAd ref={bannerRef} unitId={adUnitId} size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} /> 
  


                </View>
                    
   






    </View>
  );
}





