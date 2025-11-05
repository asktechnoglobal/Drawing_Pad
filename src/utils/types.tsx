import { Falsy, RecursiveArray, RegisteredStyle, TextStyle, ViewStyle } from "react-native";

export type SpringButtonProps = {
    onPress:any,
    text:string,
    disabled?:boolean,
    styleView?:ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>>,
    mainViewStyle?:ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>>,
    textStyle?:TextStyle | Falsy | RegisteredStyle<TextStyle> | RecursiveArray<TextStyle | Falsy | RegisteredStyle<TextStyle>>,
}

export type RootStackParamList = {
    SplshScreen:any
    Oneonboardscreen:any,
    Twoonboardscreen:any,
    Threeonboardscreen:any,
    Draw:any
}