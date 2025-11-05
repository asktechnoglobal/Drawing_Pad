import { StyleSheet, Dimensions, useWindowDimensions } from "react-native";
import colors from "./colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { isTablet } from "./constants";

export const useStyles = () => {
  const { width, height } = useWindowDimensions();
  
  return StyleSheet.create({
    commonFlexOne: {
      flex: 1,
    },
    imageBackdroundStyle: {
      flex: 1,
      resizeMode: "cover",
        paddingTop: 20,
    },
    commonContainerMainStyle: {
      backgroundColor: colors.rgbLightGreenColor,
    },
    commonFlexDirectionRow: {
      flexDirection: "row",
    },
    widthCommon: {
      width: width,
    },
    widthCommon95per: {
      width: width * 0.95,
    },
    widthCommon90per: {
      width: width * 0.9,
    },
    widthCommon85per: {
      width: width * 0.85,
    },
    widthCommon80per: {
      width:isTablet? width * 0.8:width*0.70,
    },
    widthCommon75per: {
      width: width * 0.75,
    },
    widthCommon70per: {
      width: width * 0.7,
    },
    widthCommon65per: {
      width: isTablet? width * 0.65:width * 0.55,
    },
    widthCommon60per: {
      width:isTablet? width * 0.6:width * 0.5,
    },
    widthCommon55per: {
      width:isTablet? width * 0.55:width*0.45,
    },
    widthCommon50per: {
      width: width * 0.5,
    },
    widthCommon45per: {
      width: width * 0.45,
    },
    widthCommon40per: {
      width: width * 0.4,
    },
    widthCommon35per: {
      width: width * 0.35,
    },
    widthCommon30per: {
      width: width * 0.3,
    },
    widthCommon25per: {
      width: width * 0.25,
    },
    widthCommon20per: {
      width:isTablet? width * 0.2:width*0.1,
    },
    widthCommon15per: {
      width: width * 0.15,
    },
    widthCommon10per: {
      width: width * 0.1,
    },
    widthCommon05per: {
      width: width * 0.05,
    },
    heightCommon60per: {
        height: height * 0.60,
      },
    heightCommon45per: {
      height: height * 0.45,
    },
    heightCommon40per: {
      height: height * 0.4,
    },
    heightCommon35per: {
      height: height * 0.35,
    },
    heightCommon30per: {
      height: height * 0.3,
    },
    heightCommon25per: {
      height: height * 0.25,
    },
    heightCommon20per: {
      height: height * 0.2,
    },
    heightCommon15per: {
      height: height * 0.15,
    },
    heightCommon10per: {
      height: height * 0.1,
    },
    heightCommon05per: {
      height: height * 0.05,
    },
    buttonViolateColor: {
      backgroundColor: colors.rgbViolateColor,
    },
    bgWhiteColor: {
      backgroundColor: colors.whiteCode,
    },
    pinkColorcode:{
        backgroundColor:colors.pinkColorCode
    },
    commonAlignSelf: {
      alignSelf: "center",
    },
    commontop: {
      top:isTablet? 25:8,
    },

    commontop30: {
      top: 50,
    },
    bottom5:{
        bottom:5
    },
    commonJustifyContentCenter: {
      justifyContent: "center",
    },
    commonJustifyContentSpaceBetween: {
      justifyContent: "space-between",
    },
    commonAlignItems: {
      alignItems: "center",
    },
    textAligncenterText: {
      textAlign: "center",
    },
    colorShadedBlack: {
      color: colors.shadedBlack,
    },
    colorBlackShadedViolate:{
      color:colors.violateBlackLikeColor
    },
    colorViolateColor: {
      color: colors.rgbDarkViolateColor,
    },
    colorWhite: {
      color: colors.whiteCode,
    },
    chewyRegular:{
      fontFamily:"Chewy-Regular",
    },
    comicNeueBolad:{
      fontFamily:"ComicNeue-Bold"
    },
    nunitoMedium: {
      fontFamily: "Nunito-Medium",
    },
    nunitoBlack: {
      fontFamily: "Nunito-Black",
    },
    nunitobBoldBlack: {
      fontFamily: "Nunito-BoldItalic",
    },
    nunitobBold: {
      fontFamily: "Nunito-Bold",
    },
    nunitobExtraBoldBlack: {
      fontFamily: "Nunito-ExtraBold",
    },
    fontSizeText12: {
      fontSize: isTablet?20:12,
    },
    fontSizeText14: {
      fontSize: isTablet?  28: 14,
    },
    fontSizeText16: {
      fontSize: 16,
    },
    fontSizeText18: {
      fontSize: isTablet ?18:14,
    },
    fontSizeText20: {
      fontSize: isTablet? 20:14,
    },
    fontSizeText22: {
      fontSize:isTablet? 30:15,
    },
    fontSizeText24: {
      fontSize:isTablet?24 : 12,
    },
    fontSizeText26: {
      fontSize:isTablet? 26:13,
    },
    fontSizeText28: {
      fontSize:isTablet? 28:14,
    },
    fontSizeText30: {
      fontSize: 30,
    },
    fontSizeText32: {
      fontSize:isTablet? 32:16,
    },
    fontSizeText34: {
      fontSize: isTablet? 34:17,
    },
    fontSizeText36: {
      fontSize: isTablet? 36:18,
    },
    fontSizeText38: {
      fontSize: 38,
    },
    fontSizeText40: {
      fontSize: isTablet? 40:20,
    },
    fontSizeText42: {
      fontSize: isTablet? 42:21,
    },
    fontSizeText44: {
      fontSize: 44,
    },
    fontSizeText46: {
      fontSize: 46,
    },
    fontSizeText48: {
      fontSize: 48,
    },
    fontSizeText50: {
      fontSize: 50,
    },
    fontSizeText52: {
      fontSize: isTablet ?52:26,
    },
    commonStyleLoginAndRegisteration: {
      borderWidth: 1,
      borderRadius: isTablet ? 20 : 10,
      borderColor: colors.grayColorCode,
      backgroundColor: colors.whiteCode,
      paddingVertical:isTablet? 10:0,
    },
    margin10All: {
      margin: 10,
    },
    backArrowStyle: {
      backgroundColor: colors.rgbDarkViolateColor,
      borderRadius: width * 0.06,
      borderWidth: 2,
      borderColor: colors.whiteCode,

  },
  
  });
};
