import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection:'row',
    alignItems: "center",
    justifyContent: 'center',
    padding: 8,
    width:'100%',
    gap: 20,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    width: 100,
  },
  starContainer: {
    flexDirection: "row",
    position: "relative",
  },
  star: {
    width: 24,
    height: 24,
    marginHorizontal: 2,
  },
  yellowStarsContainer: {
    flexDirection: "row",
    position: "absolute",
    left:0,
  }

});