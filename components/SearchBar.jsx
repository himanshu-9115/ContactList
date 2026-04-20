import React from "react";
import { TextInput, StyleSheet } from "react-native";

const SearchBar = ({ value, onChange }) => {
  return (
    <TextInput
      placeholder="Search contacts..."
      placeholderTextColor="#aaa"
      style={styles.input}
      value={value}
      onChangeText={onChange}
    />
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#2a2a2a",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
    marginBottom: 10,
  },
});