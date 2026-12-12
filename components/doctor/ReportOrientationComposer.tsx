import React, { useRef, useState } from 'react';
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAddOrientation } from '../../hooks/useOrientations';
import { useToast } from '../../context/ToastContext';
import { OrientationReportContext } from '../../services/types';

interface Props {
  surgeryId: string;
  doctorId: string;
  reportId: string;
  severity: OrientationReportContext['severity'];
}

export function ReportOrientationComposer({ surgeryId, doctorId, reportId, severity }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [content, setContent] = useState('');
  const sending = useRef(false);
  const mutation = useAddOrientation();
  const { showToast } = useToast();

  const send = async () => {
    if (!content.trim() || sending.current) return;
    sending.current = true;
    try {
      await mutation.mutateAsync({ surgeryId, doctorId, content: content.trim(), reportContext: { report_id: reportId, severity } });
      setContent('');
      setExpanded(false);
      showToast({ type: 'success', title: 'Orientação enviada', message: 'O paciente poderá consultá-la em Orientações por Fase.' });
    } catch {
      showToast({ type: 'error', title: 'Erro', message: 'Não foi possível enviar. Tente novamente.' });
    } finally {
      sending.current = false;
    }
  };

  return (
    <View className="bg-white rounded-xl p-4 mb-4">
      <Text className="text-base font-semibold text-gray-800 mb-3">Deseja enviar orientação?</Text>
      {expanded && (
        <>
          <TextInput
            accessibilityLabel="Orientação ao paciente"
            placeholder="Digite sua orientação ao paciente..."
            value={content}
            onChangeText={setContent}
            multiline
            maxLength={300}
            editable={!mutation.isPending}
            className="border border-gray-200 rounded-lg p-3 text-base text-gray-800"
            style={{ minHeight: 100, textAlignVertical: 'top' }}
          />
          <Text className="text-xs text-gray-500 mt-1 mb-3">{content.length}/300 caracteres</Text>
        </>
      )}
      <TouchableOpacity
        accessibilityRole="button"
        disabled={mutation.isPending || (expanded && !content.trim())}
        onPress={expanded ? send : () => setExpanded(true)}
        className="rounded-xl py-3 items-center"
        style={{ backgroundColor: '#1B3A5C', opacity: mutation.isPending || (expanded && !content.trim()) ? 0.5 : 1 }}
      >
        {mutation.isPending ? <ActivityIndicator color="white" /> : <Text className="text-white font-semibold">Enviar orientação</Text>}
      </TouchableOpacity>
      {expanded && <TouchableOpacity disabled={mutation.isPending} onPress={() => setExpanded(false)} className="items-center pt-3"><Text className="text-gray-600">Cancelar</Text></TouchableOpacity>}
    </View>
  );
}
