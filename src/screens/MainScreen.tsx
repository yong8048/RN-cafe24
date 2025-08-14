import { View } from 'react-native';
import React from 'react';
import SearchBar from '../components/SearchBar';
import MapView from '../components/MapView';

const MapScreen = () => {
  return (
    <View style={{ flex: 1 }}>
      <SearchBar />
      <MapView />
    </View>
  );
};

export default MapScreen;
