import { Platform, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  profileImage: {
    width: 200,
    height: 200,
    borderRadius: '50%',
    marginBottom: 40,
  },
  shadowBox: {
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(0, 0, 0, 0.35)',
        shadowOffset: {
          width: 0,
          height: 8,
        },
        shadowOpacity: 1,
        shadowRadius: 16,
      },
      android: {
        elevation: 16,
      },
    }),
  },
  marginBottom: {
    marginBottom:32,
    justifyContent: 'center',
    alignItems: 'center',
    width:'100%'
  }
});