import * as ImagePicker from 'expo-image-picker';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { ChipJuego } from '@/funciones/perfil/componentes/chip-juego';
import { SelectorAvatar } from '@/funciones/perfil/componentes/selector-avatar';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (clave: string) => clave,
  }),
}));

const launchImageLibraryMock = ImagePicker.launchImageLibraryAsync as jest.Mock;
const requestPermissionMock = ImagePicker.requestMediaLibraryPermissionsAsync as jest.Mock;

describe('componentes de perfil', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    requestPermissionMock.mockResolvedValue({ granted: true });
    launchImageLibraryMock.mockResolvedValue({ canceled: true, assets: null });
  });

  it('muestra el chip de juego y permite quitarlo', async () => {
    const onQuitar = jest.fn();
    await render(
      <ChipJuego
        nombre="Catan"
        tipo="mesa"
        etiquetaTipo="Mesa"
        etiquetaQuitar="Quitar Catan"
        onQuitar={onQuitar}
        testID="chip-catan"
      />,
    );

    expect(screen.getByText('Mesa · Catan')).toBeTruthy();
    const chip = screen.getByTestId('chip-catan');
    expect(chip.props.accessibilityLabel).toBe('Quitar Catan');
    fireEvent.press(chip);
    expect(onQuitar).toHaveBeenCalledTimes(1);
  });

  it('avisa cuando el usuario cancelar la galeria y no llama a onSeleccionar', async () => {
    const onSeleccionar = jest.fn();
    const onError = jest.fn();
    await render(
      <SelectorAvatar
        uri={null}
        etiquetaSubir="Subir foto"
        onSeleccionar={onSeleccionar}
        onError={onError}
      />,
    );

    fireEvent.press(screen.getByTestId('boton-subir-foto'));
    await waitFor(() => expect(launchImageLibraryMock).toHaveBeenCalled());
    expect(onSeleccionar).not.toHaveBeenCalled();
    expect(onError).not.toHaveBeenCalled();
  });

  it('entrega la foto elegida con su tipo MIME', async () => {
    const onSeleccionar = jest.fn();
    launchImageLibraryMock.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file:///foto.png', mimeType: 'image/png' }],
    });
    await render(
      <SelectorAvatar
        uri={null}
        etiquetaSubir="Subir foto"
        onSeleccionar={onSeleccionar}
        onError={jest.fn()}
      />,
    );

    fireEvent.press(screen.getByTestId('boton-subir-foto'));
    await waitFor(() =>
      expect(onSeleccionar).toHaveBeenCalledWith({
        uri: 'file:///foto.png',
        mimeType: 'image/png',
      }),
    );
  });

  it('informa del error de permisos de fotos', async () => {
    const onError = jest.fn();
    requestPermissionMock.mockResolvedValue({ granted: false });
    await render(
      <SelectorAvatar
        uri={null}
        etiquetaSubir="Subir foto"
        onSeleccionar={jest.fn()}
        onError={onError}
      />,
    );

    fireEvent.press(screen.getByTestId('boton-subir-foto'));
    await waitFor(() => expect(onError).toHaveBeenCalledWith('perfil.errores.permisoFotos'));
    expect(launchImageLibraryMock).not.toHaveBeenCalled();
  });

  it('muestra deshabilitado el avatar con IA pospuesto', async () => {
    await render(
      <SelectorAvatar
        uri="https://firmada/avatar"
        etiquetaSubir="Subir foto"
        etiquetaAvatarIa="Avatar IA"
        notaAvatarIa="Llegara mas adelante"
        onSeleccionar={jest.fn()}
        onError={jest.fn()}
      />,
    );

    expect(screen.getByText('Llegara mas adelante')).toBeTruthy();
    expect(screen.getByTestId('boton-avatar-ia').props.accessibilityState).toMatchObject({
      disabled: true,
    });
  });
});
