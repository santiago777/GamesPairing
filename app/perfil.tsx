import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/compartido/componentes/avatar';
import { Chip } from '@/compartido/componentes/chip';
import { Tarjeta } from '@/compartido/componentes/tarjeta';
import { colores, espaciado, familiasFuente, radios } from '@/compartido/tema';
import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import { useAlmacenAutenticacion } from '@/funciones/autenticacion/estado/almacen-autenticacion';
import { useFichaJugador } from '@/funciones/perfil/hooks/use-ficha-jugador';
import { ChipJuego } from '@/funciones/perfil/componentes/chip-juego';

export default function PerfilScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const usuarioId = useAlmacenAutenticacion((estado) => estado.sesion?.user.id ?? null);
  const { data, isLoading, isError, refetch } = useFichaJugador(usuarioId);

  if (isLoading && !data) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator size="large" color={colores.primary} />
        <Text style={estilos.textoCargando}>{t('perfil.cargando')}</Text>
      </View>
    );
  }

  if (isError || !data) {
    return (
      <View style={estilos.centro}>
        <Text style={estilos.textoError}>{t('perfil.errorCargar')}</Text>
        <BotonPrincipal
          titulo={t('comun.reintentar')}
          onPress={() => {
            void refetch();
          }}
          testID="boton-reintentar-perfil"
        />
      </View>
    );
  }

  const { perfil, juegos, avatarVisibleUrl } = data;
  const juegosTengo = juegos.filter((juego) => juego.lista === 'tengo');
  const juegosQuiero = juegos.filter((juego) => juego.lista === 'quiero_probar');

  return (
    <ScrollView contentContainerStyle={estilos.contenido}>
      <Tarjeta>
        <View style={estilos.cabecera}>
          <Avatar uri={avatarVisibleUrl} tamano={88} />
          <View style={estilos.cabeceraTexto}>
            <Text style={estilos.apodo}>{perfil.apodo}</Text>
            <View style={estilos.filaUbicacion}>
              <MaterialCommunityIcons
                name="map-marker-outline"
                size={16}
                color={colores.inkSuave}
              />
              <Text style={estilos.ubicacion}>
                {perfil.zona_aproximada ?? t('perfil.zonaNoIndicada')}
              </Text>
            </View>
            <View style={estilos.chips}>
              <Chip
                etiqueta={t(`perfil.modalidad.${perfil.modalidad}`)}
                fondo={colores.surfaceSuave}
              />
              <Chip
                etiqueta={t(`perfil.nivel.${perfil.nivel}`)}
                fondo={colores.tagMesa}
              />
            </View>
          </View>
        </View>

        <BotonPrincipal
          titulo={t('perfil.editarFicha')}
          onPress={() => router.push('/perfil/editar')}
          icono="pencil-outline"
          testID="boton-editar-ficha"
        />
      </Tarjeta>

      <Tarjeta>
        <Text style={estilos.tituloTarjeta}>{t('perfil.sobreMi')}</Text>
        <Text style={[estilos.biografia, !perfil.biografia ? estilos.textoSuave : null]}>
          {perfil.biografia ?? t('perfil.sinBiografia')}
        </Text>
        {perfil.rol_habitual ? (
          <Chip
            etiqueta={`${t('perfil.rol.' + perfil.rol_habitual)} · ${t(
              `perfil.clase.${perfil.clase_dnd ?? 'maga_estratega'}`,
            )}`}
            fondo={colores.tagRol}
          />
        ) : null}
        <View style={estilos.chips}>
          {perfil.ambiente_buscado.map((ambiente) => (
            <Chip
              key={ambiente}
              etiqueta={t(`perfil.ambiente.${ambiente}`)}
              fondo={colores.surfaceSuave}
            />
          ))}
        </View>
        <View style={estilos.filaDisponibilidad}>
          <MaterialCommunityIcons
            name="calendar-blank-outline"
            size={18}
            color={colores.inkSuave}
          />
          <Text style={estilos.textoSuave}>
            {perfil.disponibilidad.length > 0
              ? perfil.disponibilidad
                  .map((dia) => t(`perfil.disponibilidad.${dia}`))
                  .join(' · ')
              : t('perfil.disponibilidadSinIndicar')}
          </Text>
        </View>
        <Text style={estilos.radio}>
          {t('perfil.radio')}: {t('perfil.km', { valor: perfil.radio_busqueda_km })}
        </Text>
      </Tarjeta>

      <Tarjeta>
        <Text style={estilos.tituloTarjeta}>{t('perfil.juegosQueTengo')}</Text>
        {juegosTengo.length === 0 ? (
          <Text style={estilos.textoSuave}>{t('perfil.sinJuegos')}</Text>
        ) : (
          <View style={estilos.chips}>
            {juegosTengo.map((juego) => (
              <ChipJuego
                key={juego.id}
                nombre={juego.nombre_juego}
                tipo={juego.tipo}
                etiquetaTipo={t(`perfil.tipoJuegoCorto.${juego.tipo}`)}
              />
            ))}
          </View>
        )}

        <Text style={estilos.tituloTarjeta}>{t('perfil.quieroProbar')}</Text>
        {juegosQuiero.length === 0 ? (
          <Text style={estilos.textoSuave}>{t('perfil.sinJuegos')}</Text>
        ) : (
          <View style={estilos.chips}>
            {juegosQuiero.map((juego) => (
              <ChipJuego
                key={juego.id}
                nombre={juego.nombre_juego}
                tipo={juego.tipo}
                etiquetaTipo={t(`perfil.tipoJuegoCorto.${juego.tipo}`)}
              />
            ))}
          </View>
        )}
      </Tarjeta>

      <Pressable
        onPress={() => router.push('/ajustes')}
        accessibilityRole="button"
        testID="enlace-ajustes-perfil"
        style={estilos.enlaceAjustes}
      >
        <Text style={estilos.textoEnlace}>{t('navegacion.ajustes')}</Text>
      </Pressable>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaciado.md,
    padding: espaciado.xl,
    backgroundColor: colores.paper,
  },
  textoCargando: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    color: colores.inkSuave,
  },
  textoError: {
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 14,
    color: colores.error,
    textAlign: 'center',
  },
  contenido: {
    padding: espaciado.lg,
    gap: espaciado.lg,
    backgroundColor: colores.paper,
    paddingBottom: espaciado.seccion,
  },
  cabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.md,
  },
  cabeceraTexto: {
    flex: 1,
    gap: 4,
  },
  apodo: {
    fontFamily: familiasFuente.titulo,
    fontSize: 22,
    color: colores.ink,
  },
  filaUbicacion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ubicacion: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 13,
    color: colores.inkSuave,
    flexShrink: 1,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaciado.sm,
  },
  tituloTarjeta: {
    fontFamily: familiasFuente.titulo,
    fontSize: 18,
    color: colores.ink,
  },
  biografia: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    lineHeight: 20,
    color: colores.ink,
  },
  textoSuave: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 13,
    color: colores.inkSuave,
  },
  filaDisponibilidad: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  radio: {
    fontFamily: familiasFuente.mono,
    fontSize: 12,
    color: colores.inkSuave,
  },
  enlaceAjustes: {
    alignSelf: 'center',
    borderWidth: 2,
    borderColor: colores.ink,
    borderRadius: radios.full,
    paddingHorizontal: espaciado.lg,
    paddingVertical: espaciado.sm,
    backgroundColor: colores.surface,
  },
  textoEnlace: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
    color: colores.ink,
  },
});
