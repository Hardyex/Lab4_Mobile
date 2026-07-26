import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styles from '../style/detailListItemStyle';
const DetailListItem = ({ icon, title, subtitle }) => {
    return (
        <View style={styles.borderContainer}>
            <View style={styles.container}>
                {icon && (
                    <Icon
                        name={icon}
                        size={24}
                        style={styles.icon}
                    />
                )}
                <View style={styles.content}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.subtitle}>{subtitle}</Text>
                </View>
            </View>
        </View>
    );
};

export default DetailListItem;