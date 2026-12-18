import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { openBrowserAsync } from 'expo-web-browser';
import { Linking } from 'react-native';
import LoginScreen from '../../../app/index';
import PatientDashboard from '../../../app/patient/dashboard';
import PrivacyScreen from '../../../app/privacy';
import { useAuth } from '../../../context/AuthContext';
import { accountDeletionService } from '../../../services';
import { TermsScreen } from '../../terms/TermsScreen';

const mockBack = jest.fn();
const mockPush = jest.fn();
jest.mock('expo-router', () => ({
    useRouter: () => ({ canGoBack: () => true, back: mockBack, push: mockPush }),
    Stack: { Screen: () => null },
}));
jest.mock('../../../lib/supabase', () => ({ supabase: {} }));
jest.mock('../../../hooks/usePatientDashboard', () => ({ usePatientDashboard: () => ({ isLoading: false }) }));
jest.mock('../../../hooks/useNotifications', () => ({
    useUnreadCountByType: () => ({}),
    useMarkNotificationsAsReadByType: jest.fn(),
}));
jest.mock('../../patient/PhaseGuidelinesSheet', () => ({ PhaseGuidelinesSheet: () => null }));
jest.mock('../../../context/ToastContext', () => ({ useToast: () => ({ showToast: jest.fn() }) }));
jest.mock('../../../assets/documents/apendice-b-tcle-medico.pdf', () => 1);
jest.mock('../../../assets/documents/apendice-d-tcle-publico-alvo.pdf', () => 2);
jest.mock('expo-linear-gradient', () => ({ LinearGradient: ({ children }: React.PropsWithChildren) => children }));
jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn() }));
jest.mock('../../../context/AuthContext', () => ({ useAuth: jest.fn() }));
jest.mock('../../../services', () => ({
    accountDeletionService: { getRequestedAt: jest.fn(), requestDeletion: jest.fn() },
}));

const policy = 'https://posop-monitor-suporte.woollyaster8.chatgpt.site/privacidade';
const submittedAt = '2026-12-18T12:34:05Z';
const service = jest.mocked(accountDeletionService);
let client: QueryClient;
const page = () => (
    <QueryClientProvider client={client}>
        <PrivacyScreen />
    </QueryClientProvider>
);
const screen = () => render(page());

beforeEach(() => {
    client = new QueryClient({
        defaultOptions: { queries: { gcTime: Infinity }, mutations: { gcTime: Infinity } },
    });
    jest.clearAllMocks();
    (useAuth as jest.Mock).mockReturnValue({ user: { id: 'account-a' }, isLoading: false });
    service.getRequestedAt.mockResolvedValue(null);
    service.requestDeletion.mockResolvedValue(submittedAt);
});

afterEach(() => {
    client.clear();
    jest.restoreAllMocks();
});

it.each(['patient', 'doctor'] as const)('permite acessar a conta sem aceitar o TCLE de %s', async role => {
    const accept = jest.fn();
    const view = render(<TermsScreen role={role} onAccept={accept} />);
    await view.findByTestId('pdf-webview');
    expect(view.queryByText(/Política de privacidade/i)).toBeNull();
    fireEvent.press(view.getByText('Conta e suporte'));
    expect(mockPush).toHaveBeenCalledWith('/privacy');
    expect(accept).not.toHaveBeenCalled();
});

it('permite que o paciente acesse a conta mesmo sem uma cirurgia ativa', () => {
    (useAuth as jest.Mock).mockReturnValue({ session: { user: { id: 'patient' } }, isPatient: true });
    const view = render(<PatientDashboard />);
    expect(view.queryByText(/Política de privacidade/i)).toBeNull();
    fireEvent.press(view.getByText('Conta e suporte'));
    expect(mockPush).toHaveBeenCalledWith('/privacy');
    expect(service.requestDeletion).not.toHaveBeenCalled();
});

it('mostra a política só na escolha de perfil e volta a exibi-la ao retornar', () => {
    (useAuth as jest.Mock).mockReturnValue({ session: null, profile: null, isLoading: false });
    const view = render(<LoginScreen />);
    const policyLink = () => view.queryByRole('link', { name: 'Política de privacidade' });
    fireEvent.press(view.getByRole('link', { name: 'Política de privacidade' }));
    expect(openBrowserAsync).toHaveBeenCalledWith(policy);
    for (const role of ['Sou Paciente', 'Sou Médico']) {
        fireEvent.press(view.getByText(role));
        expect(policyLink()).toBeNull();
        if (role === 'Sou Médico') {
            fireEvent.press(view.getByText('Não possuo cadastro'));
            expect(policyLink()).toBeNull();
            fireEvent.press(view.getByText('Voltar'));
        }
        fireEvent.press(view.getByText('Voltar'));
        expect(policyLink()).toBeTruthy();
    }
    expect(service.getRequestedAt).not.toHaveBeenCalled();
});

it('mantém a tela de conta sem o link da política e impede pedidos sem sessão', () => {
    (useAuth as jest.Mock).mockReturnValue({ user: null, isLoading: false });
    const view = screen();
    expect(view.queryByText(/Política de privacidade/i)).toBeNull();
    expect(view.queryByText('Solicitar exclusão da conta')).toBeNull();
    expect(service.getRequestedAt).not.toHaveBeenCalled();
    fireEvent.press(view.getByLabelText('Fechar conta e suporte'));
    expect(mockBack).toHaveBeenCalled();
    expect(service.requestDeletion).not.toHaveBeenCalled();
});

it('oferece a URL copiável na tela inicial se o navegador falhar', async () => {
    (useAuth as jest.Mock).mockReturnValue({ session: null, profile: null, isLoading: false });
    jest.mocked(openBrowserAsync).mockRejectedValueOnce(new Error('unavailable'));
    const view = render(<LoginScreen />);
    fireEvent.press(view.getByText('Política de privacidade'));
    expect((await view.findByText(/Copie o endereço e abra/)).props.selectable).toBe(true);
});

it('oferece endereço copiável se o aplicativo de e-mail falhar', async () => {
    const mail = jest.spyOn(Linking, 'openURL').mockRejectedValueOnce(new Error('unavailable'));
    const view = screen();
    fireEvent.press(view.getByText('posopmonitor@gmail.com'));
    expect((await view.findByText(/Copie o endereço para seu/)).props.selectable).toBe(true);
    expect(mail).toHaveBeenCalledWith('mailto:posopmonitor@gmail.com?subject=Privacidade%20e%20conta%20-%20PosOp%20Monitor');
});

it('permite cancelar, exige confirmação e registra só a conta da sessão', async () => {
    const view = screen();
    fireEvent.press(await view.findByText('Solicitar exclusão da conta'));
    expect(view.queryByText(/Política de privacidade/i)).toBeNull();
    fireEvent.press(view.getByText('Cancelar'));
    expect(service.requestDeletion).not.toHaveBeenCalled();
    fireEvent.press(view.getByText('Solicitar exclusão da conta'));
    const confirm = view.getByText('Confirmar solicitação');
    fireEvent.press(confirm);
    fireEvent.press(confirm);
    await view.findByText(/Solicitação recebida em/);
    expect(service.getRequestedAt).toHaveBeenCalledWith('account-a');
    expect(service.requestDeletion).toHaveBeenCalledTimes(1);
    expect(service.requestDeletion).toHaveBeenCalledWith('account-a');
    expect(view.queryByText('Solicitar exclusão da conta')).toBeNull();
    expect(view.getByText(/Sua conta continua ativa/)).toBeTruthy();
});

it('mostra o pedido já registrado ao voltar à tela', async () => {
    service.getRequestedAt.mockResolvedValueOnce(submittedAt);
    const view = screen();
    await view.findByText(/Solicitação recebida em/);
    expect(view.queryByText('Solicitar exclusão da conta')).toBeNull();
    expect(service.requestDeletion).not.toHaveBeenCalled();
});

it('descarta a confirmação aberta quando muda a sessão', async () => {
    const view = screen();
    fireEvent.press(await view.findByText('Solicitar exclusão da conta'));
    (useAuth as jest.Mock).mockReturnValue({ user: { id: 'account-b' }, isLoading: false });
    view.rerender(page());
    await view.findByText('Solicitar exclusão da conta');
    expect(service.getRequestedAt).toHaveBeenLastCalledWith('account-b');
    expect(view.queryByText('Confirmar solicitação')).toBeNull();
});

it('permite consultar e enviar novamente após falhas sem exibir sucesso antecipado', async () => {
    service.getRequestedAt.mockRejectedValueOnce(new Error('offline'));
    service.requestDeletion.mockRejectedValueOnce(new Error('offline'));
    const view = screen();
    fireEvent.press(await view.findByText('Tentar novamente'));
    fireEvent.press(await view.findByText('Solicitar exclusão da conta'));
    fireEvent.press(view.getByText('Confirmar solicitação'));
    await view.findByText(/Não foi possível confirmar o recebimento/);
    expect(view.queryByText(/Solicitação recebida em/)).toBeNull();
    fireEvent.press(view.getByText('Confirmar solicitação'));
    await waitFor(() => expect(view.getByText(/Solicitação recebida em/)).toBeTruthy());
    expect(service.requestDeletion).toHaveBeenCalledTimes(2);
});
