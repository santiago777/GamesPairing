import { fireEvent, render, screen } from '@testing-library/react-native';

import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import { CampoTexto } from '@/funciones/autenticacion/componentes/campo-texto';

describe('componentes de autenticacion', () => {
  it('muestra etiqueta, ayuda y propaga los cambios de texto', async () => {
    const onChangeText = jest.fn();
    await render(
      <CampoTexto
        etiqueta="Correo"
        valor=""
        onChangeText={onChangeText}
        ayuda="Usa tu correo habitual"
        testID="campo"
      />,
    );

    expect(screen.getByText('Correo')).toBeTruthy();
    expect(screen.getByText('Usa tu correo habitual')).toBeTruthy();
    fireEvent.changeText(screen.getByTestId('campo'), 'ana@ejemplo.com');
    expect(onChangeText).toHaveBeenCalledWith('ana@ejemplo.com');
  });

  it('muestra el error y oculta la ayuda', async () => {
    await render(
      <CampoTexto
        etiqueta="Correo"
        valor=""
        onChangeText={jest.fn()}
        ayuda="Ayuda"
        error="Correo invalido"
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Correo invalido');
    expect(screen.queryByText('Ayuda')).toBeNull();
  });

  it('ejecuta la accion al pulsar el boton principal', async () => {
    const onPress = jest.fn();
    await render(<BotonPrincipal titulo="Entrar" onPress={onPress} testID="boton" />);

    fireEvent.press(screen.getByTestId('boton'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('deshabilita el boton mientras carga', async () => {
    const onPress = jest.fn();
    await render(
      <BotonPrincipal titulo="Entrar" onPress={onPress} cargando testID="boton" />,
    );

    fireEvent.press(screen.getByTestId('boton'));
    expect(onPress).not.toHaveBeenCalled();
    expect(screen.getByTestId('boton').props.accessibilityState).toMatchObject({
      disabled: true,
      busy: true,
    });
  });
});
