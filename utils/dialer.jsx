import { Linking } from "react-native";

export const openDialPad = (phone) => {
  Linking.openURL(`tel:${phone}`);
};