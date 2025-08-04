import { Image } from 'expo-image';
import { Platform, StyleSheet, View } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { FlashList } from '@shopify/flash-list';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <FlashList
          data={[
            'Install the Expo Go app on your phone',
            'Scan the QR code below with the Expo Go app',
            'Start coding in your favorite editor',
          ]}
          renderItem={({ item }) => (
            <View
              style={{
                paddingHorizontal: 8,
                paddingVertical: 16,
                backgroundColor: 'white',
                borderRadius: 8,
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                width: 200,
              }}
              >
                <ThemedText type="title">{item}</ThemedText>
              </View>
          )}
          horizontal
          keyExtractor={(item, index) => `step-${index}`}
          contentContainerStyle={{ paddingHorizontal: 16, overflowY: 'visible' }}
          style={{ overflowY: 'visible' }}
          showsVerticalScrollIndicator={false}
          bounces={false}
          ItemSeparatorComponent={() => <View style={{ width: 20 }} />}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
    // backgroundColor: 'dimgrey',
    paddingVertical: 16,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
