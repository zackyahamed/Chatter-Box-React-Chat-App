import {
  StyleSheet,
  View,
  TextInput,
  Text,
  Pressable,
  Alert,
  Button,
  ScrollView,
} from "react-native";
import { Image } from "expo-image";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { useEffect, useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

SplashScreen.preventAutoHideAsync();

export default function profile() {
  const userProfile = require("../assets/images/user.png");
  const [getMobile, setMobile] = useState("");
  const [getFirstName, setFirstName] = useState("");
  const [getLastName, setLastName] = useState("");
  const [getPassword, setPassword] = useState("");
  const [userImageFound, setUserImageFound] = useState(false);
  const [getUserData, setUserData] = useState([]);

  const [getImage, SetImage] = useState(userProfile);

  const [loaded, error] = useFonts({
    Bebas: require("../assets/fonts/Bebas.ttf"),
    Fredoka: require("../assets/fonts/Fredoka.ttf"),
  });

  useEffect(() => {
    async function fetchData() {
      let userJson = await AsyncStorage.getItem("user");
      let user = JSON.parse(userJson);

      let response = await fetch(
        process.env.EXPO_PUBLIC_URL + "/LoadProfileData?id=9"
      );

      if (response.ok) {
        let json = await response.json();

        if (json.success) {
          let userArray = json.jsonUserArray;

          setMobile(userArray[0].mobile, "mobile");
          setFirstName(userArray[0].first_name, "first_name");
          setLastName(userArray[0].last_name, "last_name");
          setPassword(userArray[0].password, "password");
          
        }
      }
    }

    fetchData();
  }, []);
  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);
  if (!loaded && !error) {
    return null;
  }

  const logoPath = require("../assets/images/chatterbox.png");

  return (
    <ScrollView>
      <View style={stylesheet.view1}>
        <Text style={stylesheet.text1}>My Profile</Text>

        <Pressable
          style={stylesheet.pressable3}
          onPress={async () => {
            let result = await ImagePicker.launchImageLibraryAsync({});

            if (!result.canceled) {
              SetImage(result.assets[0].uri);
            }
          }}
        >
         
          <Image
            source={getImage}
            style={stylesheet.image2}
            contentFit="contain"
          />
        </Pressable>

        <Text style={stylesheet.text3}>Mobile</Text>
        <TextInput
          style={stylesheet.input1}
          inputMode={"tel"}
          maxLength={10}
          value={getMobile}
          editable={false}
        />

        <Text style={stylesheet.text3}>First Name</Text>
        <TextInput
          style={stylesheet.input1}
          value={getFirstName}
          inputMode={"text"}
          onChangeText={(text) => {
            setFirstName(text);
          }}
        />

        <Text style={stylesheet.text3}>Last Name</Text>
        <TextInput
          style={stylesheet.input1}
          inputMode={"text"}
          value={getLastName}
          onChangeText={(text) => {
            setLastName(text);
          }}
        />

        <Text style={stylesheet.text3}>Password</Text>
        <TextInput
          style={stylesheet.input1}
          secureTextEntry={false}
          inputMode={"text"}
          value={getPassword}
          maxLength={20}
          onChangeText={(text) => {
            setPassword(text);
          }}
        />

        <Pressable
          style={stylesheet.pressable1}
          // onPress={
          //   async () => {

          //     let formData = new FormData();
          //     formData.append("mobile",getMobile);
          //     formData.append("firstName",getFirstName);
          //     formData.append("lastName",getLastName);
          //     formData.append("password",getPassword);

          //     if(getImage != userProfile){
          //       formData.append("avatarImage",{
          //         name:"avatar.png",
          //         type:"image/png",
          //         uri:getImage
          //       });
          //     }

          //     let response = await fetch(
          //       process.env.EXPO_PUBLIC_URL+"/UpdateProfile",
          //       {
          //         method: "POST",
          //         body:formData
          //       }
          //     );

          //     if (response.ok) {

          //       let json = await response.json();

          //       if(json.success){
          //         //user registration complete
          //         router.replace("/profile");
          //       }else{
          //         //problem
          //         Alert.alert("Error",json.message);
          //       }

          //     }

          //   }

          // }
        >
          <FontAwesome6 name={"arrow-up"} color={"white"} size={25} />
          <Text style={stylesheet.text4}>Update Profile</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const stylesheet = StyleSheet.create({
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
  view6_1: {
    width: 80,
    height: 80,

    borderRadius: 40,
    borderStyle: "solid",
    borderWidth: 4,
    borderColor: "back",
    justifyContent: "center",
    alignItems: "center",

},
view6_2: {
    width: 80,
    height: 80,

    borderRadius: 40,
    borderStyle: "solid",
    borderWidth: 4,
    borderColor: "green",
    justifyContent: "center",
    alignItems: "center",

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
  pressable1: {
    height: 50,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    marginTop: 10,
    flexDirection: "row",
    columnGap: 15,
  },

  pressable2: {
    justifyContent: "center",
    alignItems: "center",
  },
});
