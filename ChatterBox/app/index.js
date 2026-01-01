import { StyleSheet, View, TextInput, Text, Pressable, Alert, Button, ScrollView } from "react-native";
import { Image } from "expo-image";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { useEffect, useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";
import    AsyncStorage from '@react-native-async-storage/async-storage';
import { registerRootComponent } from "expo";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

SplashScreen.preventAutoHideAsync();

export default function index() {

  const [getMobile, setMobile] = useState("");

  const [getPassword, setPassword] = useState("");
  const [getName, setName] = useState("");




  const [loaded, error] = useFonts(
    {
      "Bebas": require("../assets/fonts/Bebas.ttf"),
      "Fredoka": require("../assets/fonts/Fredoka.ttf"),
    }
  );

  useEffect(

    ()=>{

      async function checkUserInAsyncStorage(){
      
        try {
          let userJson = await AsyncStorage.getItem("user");
          if(userJson != null){
            router.replace("/home");
          }
          
        } catch (e) {
          console.log(e);
        }
       
      }
      checkUserInAsyncStorage();
    },[]

  );

  useEffect(
    () => {
      
      if (loaded || error) {
        SplashScreen.hideAsync();
      }
    }, [loaded, error]
  );
  if (!loaded && !error) {
  
    return null;
  }

  const logoPath = require("../assets/images/chatterbox.png");

 


  return (

    <View style={stylesheet.view1}>

<StatusBar hidden={true} />
      <ScrollView >
       

        <View >

          <Text style={stylesheet.text1}>Sign In!</Text>

          <Image source={logoPath} style={stylesheet.image1} contentFit="contain" />


          <Text style={stylesheet.text2}>Hello! Wellcome Back to Chatter Box! </Text>

          <View style={stylesheet.pressable3} >
            <Text style={stylesheet.text6}>{getName}</Text>

          </View>


          <Text style={stylesheet.text3}>Mobile</Text>
          <TextInput style={stylesheet.input1} inputMode={"tel"} maxLength={10} onChangeText={
            (text) => {
              setMobile(text);

            }
          }
            onEndEditing={
              async () => {

                if (getMobile.length == 10) {


                  let response = await fetch(process.env.EXPO_PUBLIC_URL+"/GetLetters?mobile=" + getMobile);

                  if (response.ok) {
                    let json = await response.json();
                    setName(json.letters)


                  }
                }
              }
            } />



          <Text style={stylesheet.text3}>Password</Text>
          <TextInput style={stylesheet.input1} secureTextEntry={true} inputMode={"text"} maxLength={20} onChangeText={
            (text) => {
              setPassword(text);
            }
          } />

          <Pressable style={stylesheet.pressable1} onPress={
            async () => {

              let response = await fetch(
                process.env.EXPO_PUBLIC_URL+"/SignIn",
                {
                  method: "POST",
                  body: JSON.stringify(
                    {
                      mobile: getMobile,
                      password: getPassword,
                    }
                  ),
                  headers: {
                    "Content-Type": "application/json"
                  }
                }
              );

              if (response.ok) {
                let json = await response.json();

                if (json.success) {
                  //user sign in success
                  let user = json.user;


                  try {
                    
                    await AsyncStorage.setItem('user', JSON.stringify(user));

                    router.replace("/home");
                  } catch (e) {
                    Alert.alert("Error", "Unable to process Your request");

                  }

                } else {
                  //problem occured
                  Alert.alert("Error", json.message);
                }
              }



            }

          }>
            <FontAwesome6 name={"right-to-bracket"} color={"white"} size={25} />
            <Text style={stylesheet.text4}>Sign In</Text>
          </Pressable>

          <Pressable style={stylesheet.pressable2} onPress={
            () => {
              router.replace("/signup");

            }

          }>
            <Text style={stylesheet.text5}>New User? Create Account</Text>
          </Pressable>

        </View>
      </ScrollView>

    </View>

  );

}



const stylesheet = StyleSheet.create(
  {
    view1: {
      flex: 1,
      paddingVertical: 50,
      paddingHorizontal: 15,
      rowGap: 10,
      backgroundColor: "#FAF9F6",
    },
    image2: {
      alignSelf: "center",
      height: 100,
      width: 100,
      borderRadius: 200,
    },

    image1: {
      alignSelf: "center",
      height: 150,
      width: 225,
    },
    text1: {
      fontSize: 30,
      fontFamily: "Bebas",

    },
    text2: {
      alignSelf: "center",
      fontSize: 20,
      fontFamily: "Bebas",
    },
    text3: {
      fontSize: 16,
      fontFamily: "Fredoka",
    },
    input1: {
      width: "100%",
      height: 50,
      borderStyle: "solid",
      borderWidth: 2,
      borderRadius: 15,
      paddingStart: 10,
      fontSize: 18,
      fontFamily: "Fredoka",
      color: "#636363",
    },
    text4: {
      color: "white",
      fontSize: 20,
      fontFamily: "Fredoka",
    },
    text5: {
      fontSize: 13,
      fontFamily: "Fredoka",
      letterSpacing: 1,
    },
    text6: {
      fontSize: 50,

      fontFamily: "Bebas",
      letterSpacing: 1,
    },
    pressable1: {
      height: 50,
      backgroundColor: "black",
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 10,
      marginTop: 30,
      flexDirection: "row",
      columnGap: 15,
      
    },

    pressable2: {

      justifyContent: "center",
      alignItems: "center",

    },
    pressable3: {
      height: 100,
      width: 100,
      borderStyle: "solid",
      borderWidth: 2,
      alignSelf: "center",
      borderRadius: 50,
      alignItems: "center",
      justifyContent: "center",
    },
  }
);