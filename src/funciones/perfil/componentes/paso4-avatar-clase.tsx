import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { GrupoChips } from '@/compartido/componentes/grupo-chips';
import { colores, espaciado, familiasFuente } from '@/compartido/tema';
import type { ClaseDnd } from '@/compartido/tipos/base-datos';
import { CampoTexto } from '@/funciones/autenticacion/componentes/campo-texto';
import { CLASES_DND } from '@/funciones/perfil/constantes';
import { SelectorAvatar } from '@/funciones/perfil/componentes/selector-avatar';
import type { FotoElegida } from '@/funciones/perfil/servicios/fotos';

interface PropsPaso4 {
  uriAvatar: string | null;
  subiendoFoto: boolean;
  apodo: string;
  claseDnd: ClaseDnd;
  errorApodo?: string;
  errorClase?: string;
  onSeleccionarFoto: (foto: FotoElegida) => void;
  onErrorFoto: (claveError: string) => void;
  onCambiarApodo: (valor: string) => void;
  onCambiarClase: (valor: ClaseDnd) => void;
}

export function Paso4AvatarClase({
  uriAvatar,
  subiendoFoto,
  apodo,
  claseDnd,
  errorApodo,
  errorClase,
  onSeleccionarFoto,
  onErrorFoto,
  onCambiarApodo,
  onCambiarClase,
}: PropsPaso4) {
  const { t } = useTranslation();

  return (
    <View style={estilos.contenedor}>
      <SelectorAvatar
        uri={uriAvatar}
        etiquetaSubir={t('perfil.onboarding.paso4.subirFoto')}
        etiquetaAvatarIa={t('perfil.onboarding.paso4.avatarIa')}
        notaAvatarIa={t('perfil.onboarding.paso4.avatarIaPospuesto')}
        subiendo={subiendoFoto}
        onSeleccionar={onSeleccionarFoto}
        onError={onErrorFoto}
      />

      <CampoTexto
        etiqueta={t('perfil.onboarding.paso4.apodo')}
        valor={apodo}
        onChangeText={onCambiarApodo}
        error={errorApodo}
        maxLength={30}
        autoCapitalize="words"
        testID="campo-apodo"
      />

      <View style={estilos.bloque}>
        <Text style={estilos.etiqueta}>{t('perfil.onboarding.paso4.clase')}</Text>
        <GrupoChips
          opciones={CLASES_DND.map((valor) => ({
            valor,
            etiqueta: t(`perfil.clase.${valor}`),
          }))}
          seleccionUnica={claseDnd}
          onSeleccionUnica={onCambiarClase}
          testIDPrefijo="clase"
        />
        {errorClase ? (
          <Text style={estilos.error} accessibilityRole="alert">
            {errorClase}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: espaciado.lg,
  },
  bloque: {
    gap: espaciado.sm,
  },
  etiqueta: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
    color: colores.ink,
  },
  error: {
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 12,
    color: colores.error,
  },
});
