import { useEffect } from 'react';
import React from 'react';
import { View, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchContactsSuccess, mapContacts } from './Store';
import styles from '../style/contactStyle';
import ContactListItem from './ContactListItem';

const keyExtractor = ({ phone }) => phone;

const fetchContacts = async () => {
  const data = await fetch('https://randomuser.me/api/?results=50');
  const ContactData = await data.json();
  return ContactData.results.map(mapContacts);
};

const Contacts = ({ navigation }) => {
  const contacts = useSelector(state => state.contacts);
  const dispatch = useDispatch();

  useEffect(() => {
    fetchContacts()
      .then(fetchedContacts => {
        dispatch(fetchContactsSuccess(fetchedContacts));
      })
      .catch(e => {
        console.log(e);
      });
  }, [dispatch]);

  const renderContacts = ({ item }) => {
    const { name, avatar, phone } = item;
    return (
      <ContactListItem
        name={name}
        avatar={avatar}
        phone={phone}
        onPress={() => navigation.navigate('ProfileContact', { contact: item })}
      />
    );
  };

  console.log('Contacts data:', contacts);
  return (
    <View style={styles.container}>
      <FlatList
        data={contacts}
        keyExtractor={keyExtractor}
        renderItem={renderContacts}
      />
    </View>
  );
};

export default Contacts;
