import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2f2f2fff',
    borderRadius:8,
    padding: 12,
    height:50,
    flexDirection: 'row',
    gap:20,
    justifyContent:'center',
    alignItems: 'center',
    paddingLeft:16,
  },
  text: {
    fontSize: 24,
    fontWeight:'bold',
    color: 'white',
    justifyContent:'center',
    alignItems: 'center',
    paddingRight:12,
  },
  image: {
    width:24,
    height:24,
  }
});