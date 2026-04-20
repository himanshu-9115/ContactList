import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { openDialPad } from "../utils/dialer";

const ContactCard = ({ contact }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => openDialPad(contact.phone)}
    >
      <View>
        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.phone}>{contact.phone}</Text>
      </View>

      <Text style={styles.call}>📞</Text>
    </TouchableOpacity>
  );
};

export default ContactCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    marginVertical: 6,
    backgroundColor: "#1f1f1f",
    borderRadius: 10,
  },
  name: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  phone: {
    color: "#aaa",
  },
  call: {
    fontSize: 18,
  },
});