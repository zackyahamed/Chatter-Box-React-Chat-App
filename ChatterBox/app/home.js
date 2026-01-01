
import { ScrollView, StyleSheet, View, Text, Pressable, Alert, Modal, Button } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { Image } from "expo-image";
import { useFonts } from "expo-font";
import { useEffect, useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FlashList } from "@shopify/flash-list";
import * as NavigationBar from 'expo-navigation-bar';
import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { settings } from "../app/settings"


SplashScreen.preventAutoHideAsync();


export default function home() {

    const [modalVisible, setModalVisible] = useState(false);

    const [getChatArray, setChatArray] = useState([]);


    const [loaded, error] = useFonts(
        {
            "Bebas": require("../assets/fonts/Bebas.ttf"),
            "Fredoka": require("../assets/fonts/Fredoka.ttf"),
        }
    );

    useEffect(
        () => {
            async function fetchData() {
                let userJson = await AsyncStorage.getItem("user");
                let user = JSON.parse(userJson);

                let response = await fetch(process.env.EXPO_PUBLIC_URL + "/LoadHomeData2?id=" + user.id);

                if (response.ok) {
                    let json = await response.json();

                    if (json.success) {
                        let chatArray = json.jsonChatArray;

                        setChatArray(chatArray);

                    }




                }
            }

            fetchData();
        }, []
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
    const logoPath = require("../assets/images/chatterboxLogo .png");
    return (
        <View style={stylesheet.view1}>
            <View style={stylesheet.view8}>
                <Image source={logoPath} style={stylesheet.image1} contentFit="contain" />
                <Text style={stylesheet.text7}>Chatter Box</Text>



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
                                    onPress={
                                        async () => {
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

         


            <FlashList
                data={getChatArray}
                renderItem={
                    ({ item }) =>
                        <Pressable style={stylesheet.view5} onPress={
                            () => {
                               
                                router.push({
                                    pathname: "/chat",
                                    params: item
                                });
                            }
                        }>
                            <View style={item.other_user_status == 1 ? stylesheet.view6_2 : stylesheet.view6_1}>
                                {
                                    item.avatar_image_found ?
                                        <Image source={process.env.EXPO_PUBLIC_URL + "/avatarImage/" + item.other_user_mobile + ".png"} style={stylesheet.Image1} contentFit="contain" />
                                        :
                                        <Text style={stylesheet.text6}>{item.other_user_avatar_letters}</Text>
                                }

                            </View>

                            <View style={stylesheet.view4}>

                                <Text style={stylesheet.text1}>{item.other_user_name}</Text>
                                <Text style={stylesheet.text4} numberOfLines={1}>{item.message}</Text>
                                <View style={stylesheet.view7}>
                                    <Text style={stylesheet.text5}>{item.dateTime}</Text>
                                    <FontAwesome6 name={"check"} color={item.chat_status_id == 1 ? "blue" : "gray"} size={14} />
                                </View>



                            </View>
                        </Pressable>

                }
                estimatedItemSize={200}
            />
            <View style={stylesheet.view9}>
                <Pressable style={stylesheet.pressable3} onPress={() =>{}}>
                    <FontAwesome6 name={"rocketchat"} solid color={"black"} size={24} />
                </Pressable>
                <Pressable style={stylesheet.pressable1} onPress={() => {
                    router.push("/allusers");
                }}>
                    <FontAwesome6 name={"users"} color={"black"} size={24} />
                </Pressable>
                <Pressable style={stylesheet.pressable1} onPress={() => {
                    router.push("/settings");
                }}>
                    <FontAwesome6 name={"gear"} color={"black"} size={24} />
                </Pressable>

            </View>


        </View>



    );
}


const stylesheet = StyleSheet.create(
    {


        Sview1: {


        },
        view8: {


            height: 70,
            width: "100%",
            borderBottomColor: "black",
            borderBottomWidth: 2,
            flexDirection: "row",
            alignItems: "center"

        },
        centeredView: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 22,
        },
        modalView: {
            width: 300,
            margin: 20,
            backgroundColor: 'white',
            borderRadius: 20,
            padding: 35,
            alignItems: 'center',
            shadowColor: '#000',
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
            columnGap: 20
        },
        button1: {
            borderRadius: 10,
            padding: 10,
            width: 80,
            backgroundColor: "white",
            borderColor: "black",
            borderWidth: 1,
            borderStyle: "solid"
        },
        button2: {
            borderRadius: 10,
            padding: 10,
            backgroundColor: "black",
            width: 80,
        },

        textStyle1: {
            color: 'black',
            fontWeight: 'bold',
            textAlign: 'center',
        },
        textStyle2: {
            color: 'white',
            fontWeight: 'bold',
            textAlign: 'center',
        },
        modalText: {
            marginBottom: 15,
            textAlign: 'center',
            fontSize: 20,
        },
        image1: {
            alignSelf: "center",
            height: 50,
            width: 50,
            paddingHorizontal: 30
        },
        text7: {
            fontSize: 35,
            fontFamily: "Bebas",
            paddingStart: 35
        },
        pressable1: {
            paddingHorizontal: 20
        },
        view1: {
            flex: 1,
            paddingVertical: 25,
            paddingHorizontal: 25,
            backgroundColor: "#FAF9F6",

        },
        pressable3: {
            justifyContent:"center",
            alignItems:"center",
            paddingHorizontal: 20,
            backgroundColor:"#ced4da",
            height:60,
            width:70,
            borderRadius:30,
        },

        view4: {

            flex: 1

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
        view5: {

            flexDirection: "row",
            marginVertical: 10,
            columnGap: 20,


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
        view7: {
            flexDirection: "row",
            columnGap: 10,
            alignSelf: "flex-end",
            alignItems: "center",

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
            flexDirection:"row",
            justifyContent:"center",
            alignItems:"center",
            columnGap:50
        },

    }
);