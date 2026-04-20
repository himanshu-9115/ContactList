import React, { useState } from "react";
import { View, FlatList, StyleSheet, Text } from "react-native";
import ContactCard from "../components/ContactCard";
import SearchBar from "../components/SearchBar";
import { contacts } from "../data/contacts";

const HomeScreen = () => {
  const [search, setSearch] = useState("");

  const filteredContacts = contacts.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contacts</Text>

      <SearchBar value={search} onChange={setSearch} />

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ContactCard contact={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>No contacts found</Text>
        }
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 15,
    paddingTop: 40,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  empty: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 20,
  },
});