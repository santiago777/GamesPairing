import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/compartido/componentes/avatar';
import { colores, familiasFuente } from '@/compartido/tema';
import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import { claveErrorPerfil } from '@/funciones/perfil/servicios/perfil';
import { elegirFotoDeGaleria, type FotoElegida } from '@/funciones/perfil/servicios/fotos';

interface PropsSelectorAvatar {
  uri: string | null;
  etiquetaSubir: string;
  etiquetaAvatarIa?: string;
  notaAvatarIa?: string;
  deshabilitado?: boolean;
  subiendo?: boolean;
  onSeleccionar: (foto: FotoElegida) => void;
  onError: (claveError: string) => void;
}

export function SelectorAvatar({
  uri,
  etiquetaSubir,
  etiquetaAvatarIa,
  notaAvatarIa,
  deshabilitado = false,
  subiendo = false,
  onSeleccionar,
  onError,
}: PropsSelectorAvatar) {
  const [eligiendo, setEligiendo] = useState(false);

  const elegir = async () => {
    setEligiendo(true);
    try {
      const foto = await elegirFotoDeGaleria();
      if (foto) {
        onSeleccionar(foto);
      }
    } catch (error) {
      onError(claveErrorPerfil(error));
    } finally {
      setEligiendo(false);
    }
  };

  const ocupado = deshabilitado || subiendo || eligiendo;

  return (
    <View style={estilos.contenedor}>
      <Avatar uri={uri} tamano={112} testID="avatar-perfil" />
      <View style={estilos.botones}>
        <BotonPrincipal
          titulo={etiquetaSubir}
          onPress={() => {
            void elegir();
          }}
          icono="camera-plus"
          variante="secundario"
          cargando={subiendo || eligiendo}
          deshabilitado={ocupado}
          testID="boton-subir-foto"
        />
        {etiquetaAvatarIa ? (
          <View style={estilos.bloqueIa}>
            <BotonPrincipal
              titulo={etiquetaAvatarIa}
              onPress={() => undefined}
              icono="creation"
              variante="secundario"
              deshabilitado
              testID="boton-avatar-ia"
            />
            {notaAvatarIa ? <Text style={estilos.nota}>{notaAvatarIa}</Text> : null}
          </View>
        ) : null}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    alignItems: 'center',
    gap: 12,
  },
  botones: {
    width: '100%',
    gap: 8,
  },
  bloqueIa: {
    gap: 4,
  },
  nota: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 12,
    color: colores.inkSuave,
    textAlign: 'center',
  },
});
