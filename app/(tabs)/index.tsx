import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TabOneScreen() {
  return (
    <SafeAreaView>
      <View className="flex-row px-4">
        <Text>Tab One</Text>
        <Text>Tab Two </Text>
        <Text className="text-bold font-italic">Tab Three </Text>
      </View>
    </SafeAreaView>
  );
}
