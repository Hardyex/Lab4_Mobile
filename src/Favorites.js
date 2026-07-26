import 'react-native-gesture-handler';
import { useSelector } from 'react-redux';
import React from 'react';
import { View, FlatList } from 'react-native';
import ContactThum from './ContactThum';
import styles from '../style/favoriteStyle';

const keyExtractor = ({ phone }) => phone;

const Favorites = ({ navigation }) => {
  const contacts = useSelector(state => state.contacts);
  const renderFavoriteThumnail = ({ item }) => {
    const { avatar } = item;

    return (
      <ContactThum
        avatar={avatar}
        onPress={() => navigation.navigate('ProfileContact', { contact: item })}
      />
    );
  };

  const favorites = contacts.filter(contact => contact.favorite);

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={keyExtractor}
        numColumns={3}
        contentContainerStyle={styles.list}
        renderItem={renderFavoriteThumnail}
      />
    </View>
  );
};
export default Favorites;
