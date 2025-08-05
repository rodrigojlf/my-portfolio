import { Platform, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    marginBlock:32,
  },
  profileImage: {
    width: 200,
    height: 200,
    borderRadius: '50%',
    marginBottom: 40,
  },
  textContainer: {
    marginBottom: 20
  },
  text: {
    fontSize: 20,
    marginBottom: 20,
    width:'100%',
    textAlign:'center'
  },
  title: {
    fontSize:40,
    fontWeight:'bold',
    marginBottom:16,
    textAlign:'center'
  },
  textLeft: {
    textAlign:'left',
    width:'100%'
  },
  buttonContainer: {
    gap: 10,
    width: "80%",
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
});