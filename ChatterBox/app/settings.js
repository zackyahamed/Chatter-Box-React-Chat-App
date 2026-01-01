import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  Pressable,
  Alert,
  Modal,
  Button,
} from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { Image } from "expo-image";
import { useFonts } from "expo-font";
import { useEffect, useState } from "react";
import { FontAwesome5, FontAwesome6 } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FlashList } from "@shopify/flash-list";
import * as NavigationBar from "expo-navigation-bar";
import { NavigationContainer } from "@react-navigation/native";
import {
  GestureHandlerRootView,
  TextInput,
} from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";

SplashScreen.preventAutoHideAsync();

export default function settings() {
  const [modalVisible, setModalVisible] = useState(false);
  const logoPath = require("../assets/images/chatterboxLogo .png");

  const [loaded, error] = useFonts({
    Bebas: require("../assets/fonts/Bebas.ttf"),
    Fredoka: require("../assets/fonts/Fredoka.ttf"),
  });


  
  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);
  if (!loaded && !error) {
    return null;
  }
  return (
    <GestureHandlerRootView>
      <View style={stylesheet.view1}>
        <View style={stylesheet.view8}>
          <Image
            source={logoPath}
            style={stylesheet.image1}
            contentFit="contain"
          />
          <View style={{ flex: 1 }}>
            <Text style={stylesheet.text8}>Settings</Text>
          </View>

          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
              setModalVisible(!modalVisible);
            }}
          >
            <View style={stylesheet.centeredView}>
              <View style={stylesheet.modalView}>
                <Text style={stylesheet.modalText}>Do you want to LogOut?</Text>
                <View style={stylesheet.modalView2}>
                  <Pressable
                    style={stylesheet.button1}
                    onPress={async () => {
                      await AsyncStorage.removeItem("user");
                      router.replace("/");
                    }}
                  >
                    <Text style={stylesheet.textStyle1}>Yes</Text>
                  </Pressable>

                  <Pressable
                    style={stylesheet.button2}
                    onPress={() => setModalVisible(!modalVisible)}
                  >
                    <Text style={stylesheet.textStyle2}>Cancel</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </Modal>
        </View>

        <View style={stylesheet.centeredView2}>
          <Pressable style={stylesheet.view2} onPress={()=>{
            router.push("/profile");
          }}>
          <FontAwesome6 name={"user"} solid style={stylesheet.pressable2} color={"black"} size={25} />
          <Text style={stylesheet.text10}>|</Text>
          <Text style={stylesheet.text9}>My Profile</Text>
          </Pressable>

          <Pressable style={stylesheet.view2}>
          <FontAwesome6 name={"lock"} style={stylesheet.pressable2} color={"black"} size={25} />
          <Text style={stylesheet.text10}>|</Text>
          <Text style={stylesheet.text9}>Privacy</Text>
          </Pressable>

          <Pressable style={stylesheet.view2}>
          <FontAwesome6 name={"bell"} solid style={stylesheet.pressable2} color={"black"} size={25} />
          <Text style={stylesheet.text10}>|</Text>
          <Text style={stylesheet.text9}>Notifications</Text>
          </Pressable>

          <Pressable style={stylesheet.view2}>
          <FontAwesome6 name={"heart"} solid style={stylesheet.pressable2} color={"black"} size={23} />
          <Text style={stylesheet.text10}>|</Text>
          <Text style={stylesheet.text9}>Favourits</Text>
          </Pressable>

          <Pressable style={stylesheet.view2}>
          <FontAwesome6 name={"globe"} solid style={stylesheet.pressable2} color={"black"} size={23} />
          <Text style={stylesheet.text10}>|</Text>
          <Text style={stylesheet.text9}>Language</Text>
          </Pressable>

          

          <Pressable style={stylesheet.view2}>
          <FontAwesome6 name={"user-group"} style={stylesheet.pressable2} color={"black"} size={18} />
          <Text style={stylesheet.text10}>|</Text>
          <Text style={stylesheet.text9}>Invite Friends</Text>
          </Pressable>

          <Pressable style={stylesheet.view2}>
          <FontAwesome6 name={"circle-info"} style={stylesheet.pressable2} color={"black"} size={25} />
          <Text style={stylesheet.text10}>|</Text>
          <Text style={stylesheet.text9}>Help</Text>
          </Pressable>

          <Pressable style={stylesheet.view2} onPress={() => setModalVisible(true)}>
          <FontAwesome6 name={"right-from-bracket"} style={stylesheet.pressable2} color={"black"} size={25} />
          <Text style={stylesheet.text10}>|</Text>
          <Text style={stylesheet.text9}>Log Out</Text>
          </Pressable>
        </View>
 
        <View style={stylesheet.view9}>
          <Pressable
            style={stylesheet.pressable1}
            onPress={() => {
              router.push("/home");
            }}
          >
            <FontAwesome6 name={"rocketchat"} color={"black"} size={24} />
          </Pressable>
          <Pressable
            style={stylesheet.pressable1}
            onPress={() => {
              router.push("/allusers");
            }}
          >
            <FontAwesome6 name={"users"} color={"black"} size={24} />
          </Pressable>
          <Pressable style={stylesheet.pressable3}>
            <FontAwesome6 name={"gear"} color={"black"} size={24} />
          </Pressable>
        </View>
      </View>
    </GestureHandlerRootView>
  );
}

const stylesheet = StyleSheet.create({
  Sview1: {},
  inputv: {
    height: 40,
    borderRadius: 10,
    borderStyle: "solid",
    borderWidth: 2,
    fontFamily: "Fredoka",
    fontSize: 15,
    flex: 1,
    paddingStart: 10,
    flexDirection: "row",
    paddingEnd: 10,
    alignItems: "center",
  },
  input1: {
    height: 40,
    alignSelf: "center",
    fontFamily: "Fredoka",
    fontSize: 15,
    flex: 1,
    paddingStart: 10,
  },
  view8: {
    height: 70,
    width: "100%",
    borderBottomColor: "black",
    borderBottomWidth: 2,
    flexDirection: "row",
    alignItems: "center",
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },
  centeredView2: {
    flex: 1,
    rowGap: 10,
    marginTop: 22,
    
  },
  view2: {
    flexDirection:"row",
   
    
    height: 60,
    width: "100%",
    borderRadius: 10,
    alignItems:"center"
    
  },
  pressable2:{
    paddingHorizontal:20,
 
    
  },
  text9:{
    color:"black",
    paddingHorizontal:10,
    fontFamily:"Fredoka",
    fontSize:15
  },
  text10:{
    color:"black",
    paddingHorizontal:25,
    fontFamily:"Fredoka",
    fontSize:25
  },
  modalView:{
    width: 300,
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 10,
  },
  modalView2: {
    flexDirection: "row",
    columnGap: 20,
  },
  text8: {
    fontFamily: "Bebas",
    fontSize: 25,
    paddingHorizontal: 70,
  },
  button1: {
    borderRadius: 10,
    padding: 10,
    width: 80,
    backgroundColor: "white",
    borderColor: "black",
    borderWidth: 1,
    borderStyle: "solid",
  },
  button2: {
    borderRadius: 10,
    padding: 10,
    backgroundColor: "black",
    width: 80,
  },

  textStyle1: {
    color: "black",
    fontWeight: "bold",
    textAlign: "center",
  },
  textStyle2: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
    fontSize: 20,
  },
  image1: {
    alignSelf: "center",
    height: 50,
    width: 50,
    paddingHorizontal: 30,
  },
  text7: {
    fontSize: 35,
    fontFamily: "Bebas",
    paddingStart: 35,
  },
  pressable1: {
    paddingHorizontal: 20,
  },
  pressable3: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#ced4da",
    height: 60,
    width: 70,
    borderRadius: 30,
  },

  view1: {
    flex: 1,
    paddingVertical: 25,
    paddingHorizontal: 25,
    backgroundColor: "#FAF9F6",
  },

  text1: {
    fontFamily: "Bebas",
    fontSize: 20,
  },
  text2: {
    fontFamily: "Fredoka",
    fontSize: 16,
  },
  text3: {
    fontFamily: "Fredoka",
    fontSize: 14,
    alignSelf: "flex-end",
  },

  text4: {
    fontFamily: "Fredoka",
    fontSize: 14,
  },
  text5: {
    fontFamily: "Fredoka",
    fontSize: 10,
    alignSelf: "flex-end",
  },
  scrollview1: {
    marginTop: 30,
  },

  text6: {
    fontFamily: "Bebas",
    fontSize: 32,
  },
  Image1: {
    alignSelf: "center",
    height: 72,
    width: 72,
    borderRadius: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  view9: {
    width: "100%",
    height: 80,
    borderTopWidth: 2,
    borderTopColor: "Black",
    borderTopStyle: "solid",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    columnGap: 50,
  },
});
