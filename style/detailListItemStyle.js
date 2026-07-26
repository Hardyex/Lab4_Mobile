import { StyleSheet } from 'react-native';


const styles = StyleSheet.create({
    borderContainer: {
        paddingHorizontal: 24,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ccc',
    },
    icon: {
        color: 'black',
    },
    content: {
        flex: 1,
        marginLeft: 20,
        alignItems: 'flex-end',
    },
    title: {
        color: '#333',
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'right',
    },
    subtitle: {
        color: '#0066cc',
        fontSize: 14,
        marginTop: 4,
        textAlign: 'right',
    },
});