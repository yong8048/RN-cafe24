import { NaverMapView } from '@mj-studio/react-native-naver-map';
import { View, StyleSheet } from 'react-native';

const MapView = () => {
  return (
    <View style={styles.container}>
      <NaverMapView style={{ flex: 1 }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subText: {
    fontSize: 14,
    color: '#666',
  },
});

export default MapView;
