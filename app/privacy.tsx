import { useRouter } from 'expo-router';
import { CheckCircle2, Mail, Trash2, X } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { ActivityIndicator, Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppColors } from '../constants/colors';
import { useAuth } from '../context/AuthContext';
import { useAccountDeletion } from '../hooks/useAccountDeletion';

const SUPPORT_EMAIL = 'posopmonitor@gmail.com';

function DeletionRequest({ userId }: { userId: string }) {
    const { request, submit } = useAccountDeletion(userId);
    const [confirming, setConfirming] = useState(false);
    const sending = useRef(false);

    function confirm() {
        if (sending.current || request.data || !confirming) return;
        sending.current = true;
        submit.mutate(undefined, { onSettled: () => { sending.current = false; } });
    }

    if (request.isPending) {
        return <ActivityIndicator accessibilityLabel="Consultando solicitação" color={AppColors.primary[700]} />;
    }

    if (request.isError) {
        return (
            <View>
                <Text accessibilityRole="alert" className="text-gray-700">
                    Não foi possível consultar a solicitação. Verifique sua conexão ou entre em contato com o suporte.
                </Text>
                <TouchableOpacity accessibilityRole="button" onPress={() => request.refetch()} className="items-center py-4">
                    <Text className="font-semibold text-primary-700">Tentar novamente</Text>
                </TouchableOpacity>
            </View>
        );
    }

    if (request.data) {
        return (
            <View accessibilityLiveRegion="polite" className="gap-2">
                <View className="flex-row items-center gap-2">
                    <CheckCircle2 size={21} color={AppColors.success.dark} />
                    <Text className="shrink text-base font-semibold" style={{ color: AppColors.success.dark }}>
                        Solicitação recebida em {new Date(request.data).toLocaleDateString('pt-BR')}
                    </Text>
                </View>
                <Text className="text-base leading-6 text-gray-700">
                    Sua conta continua ativa. A equipe entrará em contato pelos dados cadastrados para confirmar sua identidade e informar o prazo. Você receberá a confirmação quando a exclusão for concluída.
                </Text>
                <Text className="text-sm leading-5 text-gray-600">
                    Se não reconhece o pedido ou mudou de ideia, fale com o suporte antes da exclusão.
                </Text>
            </View>
        );
    }

    return (
        <View className="gap-3">
            <Text className="text-base leading-6 text-gray-700">
                O pedido inclui sua conta e os dados associados. Registros clínicos que precisam ser mantidos por lei serão preservados.
            </Text>
            <Text className="text-base leading-6 text-gray-700">
                Sua conta ficará ativa durante a análise. A equipe confirmará sua identidade, informará o prazo e avisará quando concluir a exclusão.
            </Text>
            {confirming ? (
                <View className="rounded-xl p-4" style={{ backgroundColor: AppColors.error.light }}>
                    <Text accessibilityRole="header" className="font-semibold text-base text-gray-900">
                        Confirmar o pedido de exclusão?
                    </Text>
                    <Text className="mt-2 text-sm leading-5 text-gray-700">
                        Após a exclusão definitiva, você perderá o acesso à conta e ao histórico no app.
                    </Text>
                    {submit.isError && (
                        <Text accessibilityRole="alert" className="mt-3 text-sm" style={{ color: AppColors.error.dark }}>
                            Não foi possível confirmar o recebimento. Verifique a conexão e tente novamente ou fale com o suporte.
                        </Text>
                    )}
                    <TouchableOpacity
                        accessibilityRole="button"
                        disabled={submit.isPending}
                        onPress={() => { setConfirming(false); submit.reset(); }}
                        className="items-center py-4"
                    >
                        <Text className="text-base font-semibold text-primary-700">Cancelar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        accessibilityRole="button"
                        accessibilityState={{ busy: submit.isPending }}
                        disabled={submit.isPending}
                        onPress={confirm}
                        className="rounded-lg px-3 py-3"
                        style={{ backgroundColor: AppColors.error.dark }}
                    >
                        <Text className="text-center text-base font-semibold text-white">
                            {submit.isPending ? 'Enviando…' : 'Confirmar solicitação'}
                        </Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <TouchableOpacity
                    accessibilityRole="button"
                    onPress={() => setConfirming(true)}
                    className="mt-1 flex-row items-center justify-center gap-2 rounded-lg border p-3"
                    style={{ borderColor: AppColors.error.dark }}
                >
                    <Trash2 size={18} color={AppColors.error.dark} />
                    <Text className="shrink text-center text-base font-semibold" style={{ color: AppColors.error.dark }}>
                        Solicitar exclusão da conta
                    </Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

export default function PrivacyScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { user, isLoading } = useAuth();
    const [emailFailed, setEmailFailed] = useState(false);

    async function contactSupport() {
        try {
            await Linking.openURL(`mailto:${SUPPORT_EMAIL}?subject=Privacidade%20e%20conta%20-%20PosOp%20Monitor`);
        } catch {
            setEmailFailed(true);
        }
    }

    return (
        <View className="flex-1 bg-background">
            <View className="flex-row items-center justify-between bg-primary-700 px-5 pb-3" style={{ paddingTop: insets.top + 12 }}>
                <Text accessibilityRole="header" className="shrink text-xl font-bold text-white">Conta e suporte</Text>
                <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel="Fechar conta e suporte"
                    className="p-3"
                    onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
                >
                    <X size={22} color={AppColors.white} />
                </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 24, gap: 16 }}>
                <View className="rounded-2xl bg-white p-5 gap-3">
                    <Text accessibilityRole="header" className="text-lg font-bold text-gray-900">Exclusão da conta</Text>
                    {isLoading ? <ActivityIndicator color={AppColors.primary[700]} /> : user ? (
                        <DeletionRequest key={user.id} userId={user.id} />
                    ) : (
                        <Text className="text-base leading-6 text-gray-700">
                            Entre na sua conta para solicitar a exclusão ou escreva para o suporte se perdeu o acesso.
                        </Text>
                    )}
                </View>
                <View className="px-2">
                    <Text accessibilityRole="header" className="text-base font-semibold text-gray-900">Suporte</Text>
                    <TouchableOpacity accessibilityRole="link" onPress={contactSupport} className="flex-row items-center gap-2 py-3">
                        <Mail size={18} color={AppColors.primary[700]} />
                        <Text className="shrink text-base font-semibold text-primary-700 underline">{SUPPORT_EMAIL}</Text>
                    </TouchableOpacity>
                    {emailFailed && (
                        <Text selectable accessibilityRole="alert" className="text-gray-700 mb-2">
                            Copie o endereço para seu aplicativo de e-mail.{'\n'}{SUPPORT_EMAIL}
                        </Text>
                    )}
                    <Text className="text-sm leading-5 text-gray-600">
                        Não envie senha, CPF, fotos ou informações clínicas por e-mail.
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
}
