import { useAlmacenAjustes } from '@/compartido/estado/almacen-ajustes';
import { aplicarPreferenciaIdioma } from '@/i18n/configuracion';

jest.mock('@/i18n/configuracion', () => ({
  aplicarPreferenciaIdioma: jest.fn(() => Promise.resolve('en')),
}));

describe('useAlmacenAjustes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAlmacenAjustes.setState({ preferenciaIdioma: 'automatico', hidratado: true });
  });

  it('actualiza la preferencia de idioma y aplica el cambio en i18n', async () => {
    await useAlmacenAjustes.getState().establecerPreferenciaIdioma('en');

    expect(useAlmacenAjustes.getState().preferenciaIdioma).toBe('en');
    expect(aplicarPreferenciaIdioma).toHaveBeenCalledWith('en');
  });
});
