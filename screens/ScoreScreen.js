import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View ,TouchableOpacity,ScrollView} from 'react-native';



export default function Score() {
  return (
    <View style={styles.container}>


        <View style={styles.questionBox}>


            <Text style={styles.questionBoxText}>You finished this quiz </Text>

            <Text style={styles.questionBoxText}>Score :33/55 </Text>




        </View>








      
      <ScrollView>

        


     

      <TouchableOpacity style={styles.Button}>

        <Text style={styles.text}>
          *-/ Restart Quiz
        </Text>
      </TouchableOpacity>


      

     </ScrollView>
   






    </View>
  );
}







const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },




  Button :{


    width:320,
    height:80,
    borderColor:'green',
    borderWidth:2,
    borderRadius:4,
    margin:10,
    alignContent:'center',

   


  },

  text:{
  fontSize:20,
  textAlign:'center',
  marginTop:15,


    
  },

  questionBox :{


    width:320,
    height:200,
    borderColor:'pink',
    borderWidth:2,
    borderRadius:4,
    margin:10,
    alignContent:'center',
    textAlign:'center',





  },
  questionBoxText:{
    
  fontSize:20,
  textAlign:'center',



  }
});
