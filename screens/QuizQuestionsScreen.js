
import { StyleSheet, Text, View ,TouchableOpacity,ScrollView,FlatList,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useState,useEffect } from 'react';
import styles from './styles';
import { ClimateWeather1 } from '../Questions/ClimateWeather/ClimateWeather1';
import { ClimateWeather2 } from '../Questions/ClimateWeather/ClimateWeather2';
import { ClimateWeather3 } from '../Questions/ClimateWeather/ClimateWeather3';
import { ClimateWeather4 } from '../Questions/ClimateWeather/ClimateWeather4';
import { ClimateWeather5 } from '../Questions/ClimateWeather/ClimateWeather5';
import { ClimateWeather6 } from '../Questions/ClimateWeather/ClimateWeather6';
import { ClimateWeather7 } from '../Questions/ClimateWeather/ClimateWeather7';
import { ClimateWeather8 } from '../Questions/ClimateWeather/ClimateWeather8';
import { ClimateWeather9 } from '../Questions/ClimateWeather/ClimateWeather9';
import { ClimateWeather10 } from '../Questions/ClimateWeather/ClimateWeather10';
import { ClimateWeather11 } from '../Questions/ClimateWeather/ClimateWeather11';
import { ClimateWeather12 } from '../Questions/ClimateWeather/ClimateWeather12';
import { ClimateWeather13 } from '../Questions/ClimateWeather/ClimateWeather13';
import { ClimateWeather14 } from '../Questions/ClimateWeather/ClimateWeather14';
import { ClimateWeather15 } from '../Questions/ClimateWeather/ClimateWeather15';
import { ClimateWeather16 } from '../Questions/ClimateWeather/ClimateWeather16';
import { ClimateWeather17 } from '../Questions/ClimateWeather/ClimateWeather17';
import { ClimateWeather18 } from '../Questions/ClimateWeather/ClimateWeather18';
import { ClimateWeather19 } from '../Questions/ClimateWeather/ClimateWeather19';
import { ClimateWeather20 } from '../Questions/ClimateWeather/ClimateWeather20';
import { ClimateWeather21 } from '../Questions/ClimateWeather/ClimateWeather21';
import { ClimateWeather22 } from '../Questions/ClimateWeather/ClimateWeather22';
import { ClimateWeather23 } from '../Questions/ClimateWeather/ClimateWeather23';
import { ClimateWeather24 } from '../Questions/ClimateWeather/ClimateWeather24';
import { ClimateWeather25 } from '../Questions/ClimateWeather/ClimateWeather25';
import { ClimateWeather26 } from '../Questions/ClimateWeather/ClimateWeather26';
import { ClimateWeather27 } from '../Questions/ClimateWeather/ClimateWeather27';
import { ClimateWeather28 } from '../Questions/ClimateWeather/ClimateWeather28';
import { ClimateWeather29 } from '../Questions/ClimateWeather/ClimateWeather29';
import { ClimateWeather30 } from '../Questions/ClimateWeather/ClimateWeather30';


import { Geomorphology1 } from '../Questions/Geomorphology/Geomorphology1';
import { Geomorphology2 } from '../Questions/Geomorphology/Geomorphology2';
import { Geomorphology3 } from '../Questions/Geomorphology/Geomorphology3';
import { Geomorphology4 } from '../Questions/Geomorphology/Geomorphology4';
import { Geomorphology5 } from '../Questions/Geomorphology/Geomorphology5';
import { Geomorphology6 } from '../Questions/Geomorphology/Geomorphology6';
import { Geomorphology7 } from '../Questions/Geomorphology/Geomorphology7';
import { Geomorphology8 } from '../Questions/Geomorphology/Geomorphology8';
import { Geomorphology9 } from '../Questions/Geomorphology/Geomorphology9';
import { Geomorphology10 } from '../Questions/Geomorphology/Geomorphology10';
import { Geomorphology11 } from '../Questions/Geomorphology/Geomorphology11';
import { Geomorphology12 } from '../Questions/Geomorphology/Geomorphology12';
import { Geomorphology13 } from '../Questions/Geomorphology/Geomorphology13';
import { Geomorphology14 } from '../Questions/Geomorphology/Geomorphology14';
import { Geomorphology15 } from '../Questions/Geomorphology/Geomorphology15';
import { Geomorphology16 } from '../Questions/Geomorphology/Geomorphology16';
import { Geomorphology17 } from '../Questions/Geomorphology/Geomorphology17';
import { Geomorphology18 } from '../Questions/Geomorphology/Geomorphology18';
import { Geomorphology19 } from '../Questions/Geomorphology/Geomorphology19';
import { Geomorphology20 } from '../Questions/Geomorphology/Geomorphology20';
import { Geomorphology21 } from '../Questions/Geomorphology/Geomorphology21';
import { Geomorphology22 } from '../Questions/Geomorphology/Geomorphology22';
import { Geomorphology23 } from '../Questions/Geomorphology/Geomorphology23';
import { Geomorphology24 } from '../Questions/Geomorphology/Geomorphology24';
import { Geomorphology25 } from '../Questions/Geomorphology/Geomorphology25';
import { Geomorphology26 } from '../Questions/Geomorphology/Geomorphology26';
import { Geomorphology27 } from '../Questions/Geomorphology/Geomorphology27';
import { Geomorphology28 } from '../Questions/Geomorphology/Geomorphology28';
import { Geomorphology29 } from '../Questions/Geomorphology/Geomorphology29';
import { Geomorphology30 } from '../Questions/Geomorphology/Geomorphology30';


import { DevelopmentGeography1 } from '../Questions/DevelopmentGeography/DevelopmentGeography1';
import { DevelopmentGeography2 } from '../Questions/DevelopmentGeography/DevelopmentGeography2';
import { DevelopmentGeography3 } from '../Questions/DevelopmentGeography/DevelopmentGeography3';
import { DevelopmentGeography4 } from '../Questions/DevelopmentGeography/DevelopmentGeography4';
import { DevelopmentGeography5 } from '../Questions/DevelopmentGeography/DevelopmentGeography5';
import { DevelopmentGeography6 } from '../Questions/DevelopmentGeography/DevelopmentGeography6';
import { DevelopmentGeography7 } from '../Questions/DevelopmentGeography/DevelopmentGeography7';
import { DevelopmentGeography8 } from '../Questions/DevelopmentGeography/DevelopmentGeography8';
import { DevelopmentGeography9 } from '../Questions/DevelopmentGeography/DevelopmentGeography9';
import { DevelopmentGeography10 } from '../Questions/DevelopmentGeography/DevelopmentGeography10';
import { DevelopmentGeography11 } from '../Questions/DevelopmentGeography/DevelopmentGeography11';
import { DevelopmentGeography12 } from '../Questions/DevelopmentGeography/DevelopmentGeography12';
import { DevelopmentGeography13 } from '../Questions/DevelopmentGeography/DevelopmentGeography13';
import { DevelopmentGeography14 } from '../Questions/DevelopmentGeography/DevelopmentGeography14';
import { DevelopmentGeography15 } from '../Questions/DevelopmentGeography/DevelopmentGeography15';
import { DevelopmentGeography16 } from '../Questions/DevelopmentGeography/DevelopmentGeography16';
import { DevelopmentGeography17 } from '../Questions/DevelopmentGeography/DevelopmentGeography17';
import { DevelopmentGeography18 } from '../Questions/DevelopmentGeography/DevelopmentGeography18';
import { DevelopmentGeography19 } from '../Questions/DevelopmentGeography/DevelopmentGeography19';
import { DevelopmentGeography20 } from '../Questions/DevelopmentGeography/DevelopmentGeography20';
import { DevelopmentGeography21 } from '../Questions/DevelopmentGeography/DevelopmentGeography21';
import { DevelopmentGeography22 } from '../Questions/DevelopmentGeography/DevelopmentGeography22';
import { DevelopmentGeography23 } from '../Questions/DevelopmentGeography/DevelopmentGeography23';
import { DevelopmentGeography24 } from '../Questions/DevelopmentGeography/DevelopmentGeography24';
import { DevelopmentGeography25 } from '../Questions/DevelopmentGeography/DevelopmentGeography25';



import { SettlementGeography1 } from '../Questions/SettlementGeography/SettlementGeography1';
import { SettlementGeography2 } from '../Questions/SettlementGeography/SettlementGeography2';
import { SettlementGeography3 } from '../Questions/SettlementGeography/SettlementGeography3';
import { SettlementGeography4 } from '../Questions/SettlementGeography/SettlementGeography4';
import { SettlementGeography5 } from '../Questions/SettlementGeography/SettlementGeography5';
import { SettlementGeography6 } from '../Questions/SettlementGeography/SettlementGeography6';
import { SettlementGeography7 } from '../Questions/SettlementGeography/SettlementGeography7';
import { SettlementGeography8 } from '../Questions/SettlementGeography/SettlementGeography8';
import { SettlementGeography9 } from '../Questions/SettlementGeography/SettlementGeography9';
import { SettlementGeography10 } from '../Questions/SettlementGeography/SettlementGeography10';
import { SettlementGeography11 } from '../Questions/SettlementGeography/SettlementGeography11';
import { SettlementGeography12 } from '../Questions/SettlementGeography/SettlementGeography12';
import { SettlementGeography13 } from '../Questions/SettlementGeography/SettlementGeography13';
import { SettlementGeography14 } from '../Questions/SettlementGeography/SettlementGeography14';
import { SettlementGeography15 } from '../Questions/SettlementGeography/SettlementGeography15';
import { SettlementGeography16 } from '../Questions/SettlementGeography/SettlementGeography16';
import { SettlementGeography17 } from '../Questions/SettlementGeography/SettlementGeography17';
import { SettlementGeography18 } from '../Questions/SettlementGeography/SettlementGeography18';
import { SettlementGeography19 } from '../Questions/SettlementGeography/SettlementGeography19';
import { SettlementGeography20 } from '../Questions/SettlementGeography/SettlementGeography20';
import { SettlementGeography21 } from '../Questions/SettlementGeography/SettlementGeography21';
import { SettlementGeography22 } from '../Questions/SettlementGeography/SettlementGeography22';
import { SettlementGeography23 } from '../Questions/SettlementGeography/SettlementGeography23';
import { SettlementGeography24 } from '../Questions/SettlementGeography/SettlementGeography24';
import { SettlementGeography25 } from '../Questions/SettlementGeography/SettlementGeography25';



import { EconomicGeography1 } from '../Questions/EconomicGeography/EconomicGeography1';
import { EconomicGeography2 } from '../Questions/EconomicGeography/EconomicGeography2';
import { EconomicGeography3 } from '../Questions/EconomicGeography/EconomicGeography3';
import { EconomicGeography4 } from '../Questions/EconomicGeography/EconomicGeography4';
import { EconomicGeography5 } from '../Questions/EconomicGeography/EconomicGeography5';
import { EconomicGeography6 } from '../Questions/EconomicGeography/EconomicGeography6';
import { EconomicGeography7 } from '../Questions/EconomicGeography/EconomicGeography7';
import { EconomicGeography8 } from '../Questions/EconomicGeography/EconomicGeography8';
import { EconomicGeography9 } from '../Questions/EconomicGeography/EconomicGeography9';
import { EconomicGeography10 } from '../Questions/EconomicGeography/EconomicGeography10';
import { EconomicGeography11 } from '../Questions/EconomicGeography/EconomicGeography11';
import { EconomicGeography12 } from '../Questions/EconomicGeography/EconomicGeography12';
import { EconomicGeography13 } from '../Questions/EconomicGeography/EconomicGeography13';
import { EconomicGeography14 } from '../Questions/EconomicGeography/EconomicGeography14';
import { EconomicGeography15 } from '../Questions/EconomicGeography/EconomicGeography15';
import { EconomicGeography16 } from '../Questions/EconomicGeography/EconomicGeography16';
import { EconomicGeography17 } from '../Questions/EconomicGeography/EconomicGeography17';
import { EconomicGeography18 } from '../Questions/EconomicGeography/EconomicGeography18';
import { EconomicGeography19 } from '../Questions/EconomicGeography/EconomicGeography19';
import { EconomicGeography20 } from '../Questions/EconomicGeography/EconomicGeography20';
import { EconomicGeography21 } from '../Questions/EconomicGeography/EconomicGeography21';
import { EconomicGeography22 } from '../Questions/EconomicGeography/EconomicGeography22';
import { EconomicGeography23 } from '../Questions/EconomicGeography/EconomicGeography23';
import { EconomicGeography24 } from '../Questions/EconomicGeography/EconomicGeography24';
import { EconomicGeography25 } from '../Questions/EconomicGeography/EconomicGeography25';
import { EconomicGeography26 } from '../Questions/EconomicGeography/EconomicGeography26';
import { EconomicGeography27 } from '../Questions/EconomicGeography/EconomicGeography27';
import { EconomicGeography28 } from '../Questions/EconomicGeography/EconomicGeography28';
import { EconomicGeography29 } from '../Questions/EconomicGeography/EconomicGeography29';
import { EconomicGeography30 } from '../Questions/EconomicGeography/EconomicGeography30';


import { ResourcesSustainability1 } from '../Questions/ResourcesSustainability/Resources&Sustainability1';
import { ResourcesSustainability2 } from '../Questions/ResourcesSustainability/Resources&Sustainability2';
import { ResourcesSustainability3 } from '../Questions/ResourcesSustainability/Resources&Sustainability3';
import { ResourcesSustainability4 } from '../Questions/ResourcesSustainability/Resources&Sustainability4';
import { ResourcesSustainability5 } from '../Questions/ResourcesSustainability/Resources&Sustainability5';
import { ResourcesSustainability6 } from '../Questions/ResourcesSustainability/Resources&Sustainability6';
import { ResourcesSustainability7 } from '../Questions/ResourcesSustainability/Resources&Sustainability7';
import { ResourcesSustainability8 } from '../Questions/ResourcesSustainability/Resources&Sustainability8';
import { ResourcesSustainability9 } from '../Questions/ResourcesSustainability/Resources&Sustainability9';
import { ResourcesSustainability10 } from '../Questions/ResourcesSustainability/Resources&Sustainability10';
import { ResourcesSustainability11 } from '../Questions/ResourcesSustainability/Resources&Sustainability11';
import { ResourcesSustainability12 } from '../Questions/ResourcesSustainability/Resources&Sustainability12';
import { ResourcesSustainability13 } from '../Questions/ResourcesSustainability/Resources&Sustainability13';
import { ResourcesSustainability14 } from '../Questions/ResourcesSustainability/Resources&Sustainability14';
import { ResourcesSustainability15 } from '../Questions/ResourcesSustainability/Resources&Sustainability15';
import { ResourcesSustainability16 } from '../Questions/ResourcesSustainability/Resources&Sustainability16';
import { ResourcesSustainability17 } from '../Questions/ResourcesSustainability/Resources&Sustainability17';
import { ResourcesSustainability18 } from '../Questions/ResourcesSustainability/Resources&Sustainability18';
import { ResourcesSustainability19 } from '../Questions/ResourcesSustainability/Resources&Sustainability19';
import { ResourcesSustainability20 } from '../Questions/ResourcesSustainability/Resources&Sustainability20';
import { ResourcesSustainability21 } from '../Questions/ResourcesSustainability/Resources&Sustainability21';
import { ResourcesSustainability22 } from '../Questions/ResourcesSustainability/Resources&Sustainability22';
import { ResourcesSustainability23 } from '../Questions/ResourcesSustainability/Resources&Sustainability23';
import { ResourcesSustainability24 } from '../Questions/ResourcesSustainability/Resources&Sustainability24';
import { ResourcesSustainability25 } from '../Questions/ResourcesSustainability/Resources&Sustainability25';





export default function QuizScreen( { navigation , route }) {


  const [currentQuestion ,setCurrentQuestion] = useState(0)

  const [Score,setScore] = useState(0)

  const [shuffledOptions, setShuffledOptions] = useState([]);


  const [showHighlight,setshowHighlight] = useState(false)

  const [selectedAnswer , setSelectedAnswer] = useState(null)




const Quiz_Map = {
  ClimateWeather1: ClimateWeather1,
  ClimateWeather2: ClimateWeather2,
  ClimateWeather3: ClimateWeather3,
  ClimateWeather4: ClimateWeather4,
  ClimateWeather5: ClimateWeather5,
  ClimateWeather6: ClimateWeather6,
  ClimateWeather7: ClimateWeather7,
  ClimateWeather8: ClimateWeather8,
  ClimateWeather9: ClimateWeather9,
  ClimateWeather10: ClimateWeather10,
  ClimateWeather11: ClimateWeather11,
  ClimateWeather12: ClimateWeather12,
  ClimateWeather13: ClimateWeather13,
  ClimateWeather14: ClimateWeather14,
  ClimateWeather15: ClimateWeather15,
  ClimateWeather16: ClimateWeather16,
  ClimateWeather17: ClimateWeather17,
  ClimateWeather18: ClimateWeather18,
  ClimateWeather19: ClimateWeather19,
  ClimateWeather20: ClimateWeather20,
  ClimateWeather21: ClimateWeather21,
  ClimateWeather22: ClimateWeather22,
  ClimateWeather23: ClimateWeather23,
  ClimateWeather24: ClimateWeather24,
  ClimateWeather25: ClimateWeather25,
  ClimateWeather26: ClimateWeather26,
  ClimateWeather27: ClimateWeather27,
  ClimateWeather28: ClimateWeather28,
  ClimateWeather29: ClimateWeather29,
  ClimateWeather30: ClimateWeather30,



  Geomorphology1: Geomorphology1,
  Geomorphology2: Geomorphology2,
  Geomorphology3: Geomorphology3,
  Geomorphology4: Geomorphology4,
  Geomorphology5: Geomorphology5,
  Geomorphology6: Geomorphology6,
  Geomorphology7: Geomorphology7,
  Geomorphology8: Geomorphology8,
  Geomorphology9: Geomorphology9,
  Geomorphology10: Geomorphology10,
  Geomorphology11: Geomorphology11,
  Geomorphology12: Geomorphology12,
  Geomorphology13: Geomorphology13,
  Geomorphology14: Geomorphology14,
  Geomorphology15: Geomorphology15,
  Geomorphology16: Geomorphology16,
  Geomorphology17: Geomorphology17,
  Geomorphology18: Geomorphology18,
  Geomorphology19: Geomorphology19,
  Geomorphology20: Geomorphology20,
  Geomorphology21: Geomorphology21,
  Geomorphology22: Geomorphology22,
  Geomorphology23: Geomorphology23,
  Geomorphology24: Geomorphology24,
  Geomorphology25: Geomorphology25,
  Geomorphology26: Geomorphology26,
  Geomorphology27: Geomorphology27,
  Geomorphology28: Geomorphology28,
  Geomorphology29: Geomorphology29,
  Geomorphology30: Geomorphology30,



  DevelopmentGeography1: DevelopmentGeography1,
  DevelopmentGeography2: DevelopmentGeography2,
  DevelopmentGeography3: DevelopmentGeography3,
  DevelopmentGeography4: DevelopmentGeography4,
  DevelopmentGeography5: DevelopmentGeography5,
  DevelopmentGeography6: DevelopmentGeography6,
  DevelopmentGeography7: DevelopmentGeography7,
  DevelopmentGeography8: DevelopmentGeography8,
  DevelopmentGeography9: DevelopmentGeography9,
  DevelopmentGeography10: DevelopmentGeography10,
  DevelopmentGeography11: DevelopmentGeography11,
  DevelopmentGeography12: DevelopmentGeography12,
  DevelopmentGeography13: DevelopmentGeography13,
  DevelopmentGeography14: DevelopmentGeography14,
  DevelopmentGeography15: DevelopmentGeography15,
  DevelopmentGeography16: DevelopmentGeography16,
  DevelopmentGeography17: DevelopmentGeography17,
  DevelopmentGeography18: DevelopmentGeography18,
  DevelopmentGeography19: DevelopmentGeography19,
  DevelopmentGeography20: DevelopmentGeography20,
  DevelopmentGeography21: DevelopmentGeography21,
  DevelopmentGeography22: DevelopmentGeography22,
  DevelopmentGeography23: DevelopmentGeography23,
  DevelopmentGeography24: DevelopmentGeography24,
  DevelopmentGeography25: DevelopmentGeography25,



  SettlementGeography1: SettlementGeography1,
  SettlementGeography2: SettlementGeography2,
  SettlementGeography3: SettlementGeography3,
  SettlementGeography4: SettlementGeography4,
  SettlementGeography5: SettlementGeography5,
  SettlementGeography6: SettlementGeography6,
  SettlementGeography7: SettlementGeography7,
  SettlementGeography8: SettlementGeography8,
  SettlementGeography9: SettlementGeography9,
  SettlementGeography10: SettlementGeography10,
  SettlementGeography11: SettlementGeography11,
  SettlementGeography12: SettlementGeography12,
  SettlementGeography13: SettlementGeography13,
  SettlementGeography14: SettlementGeography14,
  SettlementGeography15: SettlementGeography15,
  SettlementGeography16: SettlementGeography16,
  SettlementGeography17: SettlementGeography17,
  SettlementGeography18: SettlementGeography18,
  SettlementGeography19: SettlementGeography19,
  SettlementGeography20: SettlementGeography20,
  SettlementGeography21: SettlementGeography21,
  SettlementGeography22: SettlementGeography22,
  SettlementGeography23: SettlementGeography23,
  SettlementGeography24: SettlementGeography24,
  SettlementGeography25: SettlementGeography25,


  EconomicGeography1: EconomicGeography1,
  EconomicGeography2: EconomicGeography2,
  EconomicGeography3: EconomicGeography3,
  EconomicGeography4: EconomicGeography4,
  EconomicGeography5: EconomicGeography5,
  EconomicGeography6: EconomicGeography6,
  EconomicGeography7: EconomicGeography7,
  EconomicGeography8: EconomicGeography8,
  EconomicGeography9: EconomicGeography9,
  EconomicGeography10: EconomicGeography10,
  EconomicGeography11: EconomicGeography11,
  EconomicGeography12: EconomicGeography12,
  EconomicGeography13: EconomicGeography13,
  EconomicGeography14: EconomicGeography14,
  EconomicGeography15: EconomicGeography15,
  EconomicGeography16: EconomicGeography16,
  EconomicGeography17: EconomicGeography17,
  EconomicGeography18: EconomicGeography18,
  EconomicGeography19: EconomicGeography19,
  EconomicGeography20: EconomicGeography20,
  EconomicGeography21: EconomicGeography21,
  EconomicGeography22: EconomicGeography22,
  EconomicGeography23: EconomicGeography23,
  EconomicGeography24: EconomicGeography24,
  EconomicGeography25: EconomicGeography25,
  EconomicGeography26: EconomicGeography26,
  EconomicGeography27: EconomicGeography27,
  EconomicGeography28: EconomicGeography28,
  EconomicGeography29: EconomicGeography29,
  EconomicGeography30: EconomicGeography30,


  ResourcesSustainability1: ResourcesSustainability1,
  ResourcesSustainability2: ResourcesSustainability2,
  ResourcesSustainability3: ResourcesSustainability3,
  ResourcesSustainability4: ResourcesSustainability4,
  ResourcesSustainability5: ResourcesSustainability5,
  ResourcesSustainability6: ResourcesSustainability6,
  ResourcesSustainability7: ResourcesSustainability7,
  ResourcesSustainability8: ResourcesSustainability8,
  ResourcesSustainability9: ResourcesSustainability9,
  ResourcesSustainability10: ResourcesSustainability10,
  ResourcesSustainability11: ResourcesSustainability11,
  ResourcesSustainability12: ResourcesSustainability12,
  ResourcesSustainability13: ResourcesSustainability13,
  ResourcesSustainability14: ResourcesSustainability14,
  ResourcesSustainability15: ResourcesSustainability15,
  ResourcesSustainability16: ResourcesSustainability16,
  ResourcesSustainability17: ResourcesSustainability17,
  ResourcesSustainability18: ResourcesSustainability18,
  ResourcesSustainability19: ResourcesSustainability19,
  ResourcesSustainability20: ResourcesSustainability20,
  ResourcesSustainability21: ResourcesSustainability21,
  ResourcesSustainability22: ResourcesSustainability22,
  ResourcesSustainability23: ResourcesSustainability23,
  ResourcesSustainability24: ResourcesSustainability24,
  ResourcesSustainability25: ResourcesSustainability25,



};


  const shuffleArray = (array) => {

  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
  
};



  const Check = (ChoosenAnswer,CorrectAnswer)=>{

      setshowHighlight(true)
      setSelectedAnswer(ChoosenAnswer)



    if (ChoosenAnswer == CorrectAnswer){
      
      setScore(prev => prev+1)

     // alert('correct')
    
    }

    setTimeout(() => {

      setCurrentQuestion(prev => prev +1)
      setshowHighlight(false)
      setSelectedAnswer(null)
      
    }, 1000);


  };


  const RestartQuiz = async() =>{

    try{

      await AsyncStorage.removeItem(`Page${Quiz}`)
      await AsyncStorage.removeItem(`Score${Quiz}`)

      setCurrentQuestion(0);
      setScore(0);

      console.log('Restarted sucessfully')

    }catch(error){

      console.log(error)

      
    }

  }
  



//Saving Quiz data
//Saving



const SaveQuizInfo = async(score,PageNum) =>{
  
  try{






    await AsyncStorage.setItem(`Page${Quiz}`,PageNum.toString());

    await AsyncStorage.setItem(`Score${Quiz}`,score.toString());

    console.log("Saved successfully");




  }catch(eror){


    console.log(error);


  }

}



//Clear Quiz data




//get Quiz info
const getQuizInfo = async () =>{


  try{

    const savedPage = await AsyncStorage.getItem(`Page${Quiz}`);
    const savedScore = await AsyncStorage.getItem(`Score${Quiz}`);

    setCurrentQuestion(savedPage ? parseInt(savedPage ,10):0);
    setScore(savedScore ? parseInt(savedScore ,10):0);


  }catch(error){


    console.log(error)
  }



}




//  Dynamic Font 


const dynamicFont =(text)=>{

  const length = text.length;

  console.log(length)

  

  if (length <40) return 23;
  if (length <70) return 21;
  if (length <100) return 18;

  return 13;



}


useEffect(() => {
  if (QuizNum && QuizNum[currentQuestion]) {
    setShuffledOptions(
      shuffleArray(QuizNum[currentQuestion].Option)
    );
  }
}, [currentQuestion, QuizNum]);




useEffect(()=>{

  getQuizInfo();
  console.log('Got data sucessfully')

},[])


useEffect(()=>{

  SaveQuizInfo(Score,currentQuestion);

},[Score,currentQuestion])







  const { Quiz } = route.params;

  const QuizNum = Quiz_Map[Quiz]




  if ( currentQuestion >= QuizNum.length){

    return(

           <View style={styles.container}>

            
                    <StatusBar hidden={true}/>
          
          
                  <View style={styles.RestartBox}>
          
          
                      <Text style={styles.questionBoxText}>You finished this quiz {"\n"} Score :{Score}/10</Text>
          
                    
          
          
          
                  </View>
          
        
                <ScrollView>
          
                
          
               
          
                <TouchableOpacity style={styles.RestartButton} onPress={()=>RestartQuiz()}>
          
                  <Text style={styles.Rtext}>
                     Restart Quiz
                  </Text>
                </TouchableOpacity>
          
          
                
          
               </ScrollView>
             
          
          
          
          
          
          
              </View>



    )



  }


  return (


    








    <View style={styles.container}>
      
              <StatusBar hidden={true}/>


      

        <Text style={styles.NumText}>Question {currentQuestion+1} of 10</Text>
        <View style={styles.questionBox}>


            <Text style={styles.questionBoxText}>{QuizNum[currentQuestion].question}</Text>



        </View>

        <View style={styles.quizbtnContainer}>


            {shuffledOptions.map((item, index)=>(


                <TouchableOpacity

                key={index}
                disabled={showHighlight}
                activeOpacity={0.9}
                 style={[styles.QuizButton ,


                  showHighlight && item === QuizNum[currentQuestion].answer && {

                    borderColor:'#005601ce',
                    borderWidth:3,


                  },

                  showHighlight &&
                  
                  item === selectedAnswer && 
                  item !==QuizNum[currentQuestion].answer && {

                    borderColor:"red",
                      borderWidth:3,


                  }




                 ]} 
                 
                 onPress={()=> Check(item, QuizNum[currentQuestion].answer)}>



                      <Text style={[styles.btntext, {fontSize :dynamicFont(item)}] }>
                        {item}
                      </Text>
                    </TouchableOpacity>


            ))}
        </View> 
           




    </View>
  );
}