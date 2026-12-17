import { render, screen } from '@testing-library/react-native';

import { AvisoSinConexion } from '@/compartido/componentes/aviso-sin-conexion';
import { useEstadoConexion } from '@/compartido/hooks/use-estado-conexion';

jest.mock('@/compartido/hooks/use-estado-conexion', () => ({
  useEstadoConexion: jest.fn(),
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (clave: string) => clave,
  }),
}));

describe('AvisoSinConexion', () => {
  const useEstadoConexionMock = useEstadoConexion as jest.Mock;

  it('no muestra ningun aviso cuando hay conexion', async () => {
    useEstadoConexionMock.mockReturnValue({ estaConectado: true });

    await render(<AvisoSinConexion />);

    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('muestra el aviso traducido cuando no hay conexion', async () => {
    useEstadoConexionMock.mockReturnValue({ estaConectado: false });

    await render(<AvisoSinConexion />);

    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByText('comun.sinConexion')).toBeTruthy();
  });
});
