import { View } from 'react-native';
import ContactThum from './ContactThum';
import { toggleFavorite } from './Store';
import { IconButton } from 'react-native-paper';
import styles from '../style/profileContactStyle';
import { useDispatch } from 'react-redux';
import DetailListItem from './DetailListItem';

const ProfileContact = ({ route }) => {
  const { contact } = route.params;
  const { id, avatar, name, email, phone, cell, favorite } = contact;
  const dispatch = useDispatch();

  const handleFavoritePress = () => {
    dispatch(toggleFavorite(id));
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatarSection}>
        <ContactThum avatar={avatar} name={name} phone={phone} />
      </View>
      <View style={styles.detailsSection}>
        <DetailListItem icon="mail" title="Email" subtitle={email} />
        <DetailListItem icon="phone" title="Work" subtitle={phone} />
        <DetailListItem icon="smartphone" title="Personal" subtitle={cell} />

        <View style={styles.buttonContainer}>
          <IconButton
            icon={favorite === true ? 'star-check' : 'star-check-outline'}
            iconColor="#663399"
            size={20}
            onPress={handleFavoritePress}
          />
        </View>
      </View>
    </View>
  );
};
export default ProfileContact;
