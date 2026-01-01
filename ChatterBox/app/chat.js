import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Text, TextInput, Pressable, Alert ,Modal, KeyboardAvoidingView} from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { useEffect, useState, useRef } from "react";
import { FontAwesome6 } from "@expo/vector-icons";
import { FlashList } from "@shopify/flash-list";
import { router, useLocalSearchParams } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';

SplashScreen.preventAutoHideAsync();

export default function chat() {
    //model
    const [modalVisible, setModalVisible] = useState(false);

    //get parameters

    const item = useLocalSearchParams();


    //store chat array
    const [getChatText, setChatText] = useState("");
    const [getChatId,setChatId]= useState("");

    //store chat array
    const [getChatArray, setChatArray] = useState([]);

    const [loaded, error] = useFonts(
        {
            "Bebas": require("../assets/fonts/Bebas.ttf"),
            "Fredoka": require("../assets/fonts/Fredoka.ttf"),
        }
    );
    const flashListRef = useRef(null); // Reference to FlashList


    useEffect(() => {
      if (flashListRef.current && getChatArray.length > 0) {
        flashListRef.current.scrollToEnd({ animated: false });
      }
    }, [getChatArray]); 
  
    useEffect(
        () => {
            if (loaded || error) {
                SplashScreen.hideAsync();
            }
        }, [loaded, error]
    );

    //fetch chat array from server
    useEffect(
        () => {
            async function fetchChatArray() {
                let userJson = await AsyncStorage.getItem("user");
                let user = JSON.parse(userJson);
                let response = await fetch(process.env.EXPO_PUBLIC_URL+"/LoadChat?logged_user_id=" + user.id + "&other_user_id=" + item.other_user_id);
                if (response.ok) {
                    let chatArray = await response.json();

                    setChatArray(chatArray);
                }
            }
          //  fetchChatArray();
          setInterval(()=>{
            fetchChatArray();
          },1000);
        }, []
    );

    if (!loaded && !error) {
        return null;
    }

    return (
        <View style={stylesheet.view1}>
            <StatusBar hidden={true} />

            <View style={stylesheet.view2}>
                <View style={stylesheet.view3}>
                    {
                        item.avatar_image_found == "true"
                            ? <Image source={process.env.EXPO_PUBLIC_URL+"/avatarImage/" + item.other_user_mobile + ".png"} style={stylesheet.image1} contentFit={"contain"} />
                            : <Text style={stylesheet.text1}>{item.other_user_avatar_letters}</Text>
                    }


                </View>
                <View style={stylesheet.view4}>
                    <Text style={stylesheet.text2}>{item.other_user_name}</Text>
                    <Text style={item.other_user_status == 1 ?stylesheet.text3:stylesheet.text3_2}>{item.other_user_status == 1 ? "Online" : "Offline"}</Text>
                </View>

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
                <Text style={stylesheet.modalText}>Delete This Message?</Text>
                <View style={stylesheet.modalView2}>
                  <Pressable
                    style={stylesheet.button1}
                    onPress={
                        async () => {
                           
                            let chatId = getChatId;
            
                            let response = await fetch(
                              process.env.EXPO_PUBLIC_URL + "/DeleteChat?id="+chatId
                            );
            
                            if (response.ok) {
                                  setModalVisible(false);
                              let json = await response.json();
            
                              if (json.success) {
                                router.replace({
                                    pathname: "/chat",
                                    params: item
                                });
                               
                              }else{
                                Alert.alert("Error",json.message);
                              }
                            }
                          }}
                    //   Alert.alert("id",getChatId);
                    
                    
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
          <KeyboardAvoidingView style={{flex:1}}>
          <View style={stylesheet.centerView}>
                    
                    <FlashList
                        ref={flashListRef}
                        data={getChatArray}
                        renderItem={
                            ({ item }) =>
                                <Pressable onLongPress={()=>{
                                    item.side=="left"? Alert.alert("Error","You cant Delet other's Messages"): 
                                    setModalVisible(true);
                                    setChatId(item.chat_id);
                                    }}>
                                <View style={item.side == "right" ? stylesheet.view5_1 : stylesheet.view5_2}>
                                    <Text style={stylesheet.text4}>{item.message}</Text>
                                    <View style={stylesheet.view6}>
                                        <Text style={stylesheet.text5}>{item.dateTime}</Text>
                                        {
                                            item.side == "right" ?
                                                <FontAwesome6 name={"check"} color={item.status == 1 ? "blue" : "white"} style={{ marginTop: 4, }} size={14} />
                                                :
                                                null
                                        }
    
                                    </View>
    
                                </View>
                                </Pressable>
                        }
                        estimatedItemSize={200}
    
                    />
                    
    
    
    
                </View>
          </KeyboardAvoidingView>
            
            <View style={stylesheet.view7}>
                <TextInput style={stylesheet.input1} value={getChatText} onChangeText={
                    (text) => {
                        setChatText(text);
                    }
                } />
                <Pressable style={stylesheet.pressable1} onPress={
                    async () => {

                        if(getChatText.length==0){
                            Alert.alert("Error","Plese Enter Your Message");
                        }else{
                            let userJson = await AsyncStorage.getItem("user");
                            let user = JSON.parse(userJson);
                            let response = await fetch(process.env.EXPO_PUBLIC_URL+"/SendChat?logged_user_id="+user.id+"&other_user_id=" + item.other_user_id + "&message=" + getChatText);
                            if (response.ok) {
                                let json = await response.json();
    
                                if (json.success) {
                                  
                                    setChatText("");
                                }
                            }
                        }

                       
                    }
                }>
                    <FontAwesome6 name={"paper-plane"} color={"white"} size={28} />
                </Pressable>
            </View>

        </View>
    );
}
const stylesheet = StyleSheet.create(
    {
        view1: {
            flex: 1,
        },
        view2: {

            
            paddingHorizontal: 20,
            flexDirection: "row",
            columnGap: 10,
            
            backgroundColor:"black",
            padding:10,
            borderRadius:5,
            borderColor:"white",
            borderStyle:"solid",
            borderWidth:2,

        },
        view3: {
            
           backgroundColor:"white",
            width: 80,
            height: 80,
            borderRadius: 40,
            justifyContent: "center",
            alignItems: "center",
            borderStyle: "solid",
            borderColor: "white",
            borderWidth: 2,

        },
        image1: {
            width: 76,
            height: 76,
            borderRadius: 40,
        },
        text1: {
            fontSize: 32,
            fontFamily: "Bebas",
            color:"black"
        },
        text2: {
            fontSize: 20,
            fontFamily: "Fredoka",
            color:"white"
        },
        text3: {
            fontSize: 20,
            color: "green",
        },
        text3_2: {
            fontSize: 20,
            color: "white",
        },
        text4: {
            fontSize: 18,
            color:"white"

        },
        text5: {
            fontSize: 12,
             color:"white"
        },
        centeredView: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 22,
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
        view5_1: {
            backgroundColor: "black",
            borderRadius: 10,
            marginHorizontal: 20,
            marginVertical: 5,
            padding: 10,
            justifyContent: "center",
            alignSelf: 'flex-end',
            rowGap: 3,

        },
        view5_2: {
            backgroundColor: "black",
            borderRadius: 10,
            marginHorizontal: 20,
            marginVertical: 15,
            padding: 10,
            justifyContent: "center",
            alignSelf: "flex-start",
            rowGap: 3,

        },
        view6: {
            flexDirection: "row",
            columnGap: 10,
        },
        view7: {
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            columnGap: 8,
            paddingHorizontal: 20,
            marginVertical: 20,


        },
        input1: {
            height: 50,
            borderRadius: 10,
            borderStyle: "solid",
            borderWidth: 2,
            fontFamily: "Fredoka",
            fontSize: 15,
            flex: 1,
            paddingStart: 10

        },
        pressable1: {
            backgroundColor: "black",
            borderRadius: 15,
            padding: 10,
            justifyContent: "center",
            alignItems: "center",
        },
        centerView: {
            flex:1,
            marginVertical: 20,
        },


    }
);