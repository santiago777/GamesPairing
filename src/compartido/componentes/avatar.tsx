import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { colores, sombraSolida } from '@/compartido/tema';

interface PropsAvatar {
  uri?: string | null;
  tamano?: number;
  testID?: string;
}

export function Avatar({ uri, tamano = 88, testID }: PropsAvatar) {
  return (
    <View
      style={[
        estilos.contenedor,
        { width: tamano, height: tamano, borderRadius: tamano / 2 },
        sombraSolida(2),
      ]}
      testID={testID}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={{ width: tamano, height: tamano, borderRadius: tamano / 2 }}
          contentFit="cover"
          transition={150}
        />
      ) : (
        <MaterialCommunityIcons
          name="account-circle"
          size={tamano * 0.8}
          color={colores.inkSuave}
        />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    backgroundColor: colores.surfaceSuave,
    borderWidth: 2,
    borderColor: colores.ink,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
