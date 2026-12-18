import { useRouter } from 'expo-router';
import { ShieldCheck } from 'lucide-react-native';
import { Text, TouchableOpacity } from 'react-native';
import { AppColors } from '../../constants/colors';
import { ActionMenuItem } from '../patient/ActionMenuItem';

export function PrivacyMenuItem({ compact = false, disabled = false }: { compact?: boolean; disabled?: boolean }) {
    const router = useRouter();
    const open = () => router.push('/privacy');

    if (compact) {
        return (
            <TouchableOpacity
                accessibilityRole="button"
                className="flex-row items-center justify-center min-h-12 gap-2"
                disabled={disabled}
                onPress={open}
            >
                <ShieldCheck size={18} color={AppColors.primary[700]} />
                <Text className="text-sm font-semibold text-primary-700">Conta e suporte</Text>
            </TouchableOpacity>
        );
    }

    return (
        <ActionMenuItem
            title="Conta e suporte"
            subtitle="Solicite ou acompanhe a exclusão da conta"
            icon={ShieldCheck}
            iconColor={AppColors.primary[700]}
            iconBgColor="bg-primary-50"
            disabled={disabled}
            onPress={open}
        />
    );
}
