import { openBrowserAsync } from 'expo-web-browser';
import { ExternalLink } from 'lucide-react-native';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { AppColors } from '../../constants/colors';

const POLICY_URL = 'https://posop-monitor-suporte.woollyaster8.chatgpt.site/privacidade';

export function PrivacyPolicyLink() {
    const [failed, setFailed] = useState(false);

    async function openPolicy() {
        setFailed(false);
        try {
            await openBrowserAsync(POLICY_URL);
        } catch {
            setFailed(true);
        }
    }

    return (
        <View>
            <TouchableOpacity
                accessibilityRole="link"
                accessibilityLabel="Política de privacidade"
                onPress={openPolicy}
                className="min-h-12 flex-row items-center justify-center gap-2 py-3"
            >
                <Text className="shrink text-base font-semibold text-white underline">Política de privacidade</Text>
                <ExternalLink size={16} color={AppColors.white} />
            </TouchableOpacity>
            {failed && (
                <Text selectable accessibilityRole="alert" className="text-center text-sm text-white mb-3">
                    Não foi possível abrir a página. Copie o endereço e abra no navegador.{'\n'}{POLICY_URL}
                </Text>
            )}
        </View>
    );
}
