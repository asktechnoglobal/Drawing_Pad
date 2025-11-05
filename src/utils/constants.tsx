import DeviceInfo from 'react-native-device-info';

export const isTablet = DeviceInfo.isTablet();

export const SCREEN_PATH = {
    ONE_ONBOARD_SCREEN:"ONE_ONBOARD_SCREEN",
    TWO_ONBOARD_SCREEN:"TWO_ONBOARD_SCREEN",
    THREE_ONBOARD_SCREEN:"THREE_ONBOARD_SCREEN",
    DRAW:"DRAW_SCREEN"
}