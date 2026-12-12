import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { ReportOrientationComposer } from '../ReportOrientationComposer';
const mockSend = jest.fn();
const mockToast = jest.fn();
jest.mock('../../../hooks/useOrientations', () => ({ useAddOrientation: () => ({ mutateAsync: mockSend, isPending: false }) }));
jest.mock('../../../context/ToastContext', () => ({ useToast: () => ({ showToast: mockToast }) }));
const props = { surgeryId: 's1', doctorId: 'd1', reportId: 'r1', severity: 'critical' as const };
beforeEach(() => jest.clearAllMocks());
it('envia a classificação do relatório e limpa somente após sucesso', async () => {
  mockSend.mockResolvedValue({});
  render(<ReportOrientationComposer {...props} />);
  fireEvent.press(screen.getByText('Enviar orientação'));
  fireEvent.changeText(screen.getByLabelText('Orientação ao paciente'), '  Mensagem de teste  ');
  await act(async () => { fireEvent.press(screen.getByText('Enviar orientação')); });
  await waitFor(() => expect(screen.queryByLabelText('Orientação ao paciente')).toBeNull());
  expect(mockSend).toHaveBeenCalledWith({ surgeryId: 's1', doctorId: 'd1', content: 'Mensagem de teste', reportContext: { report_id: 'r1', severity: 'critical' } });
});
it('mantém o texto quando o envio falha e bloqueia texto vazio', async () => {
  mockSend.mockRejectedValue(new Error('offline'));
  render(<ReportOrientationComposer {...props} severity="warning" />);
  fireEvent.press(screen.getByText('Enviar orientação'));
  fireEvent.press(screen.getByText('Enviar orientação'));
  expect(mockSend).not.toHaveBeenCalled();
  fireEvent.changeText(screen.getByLabelText('Orientação ao paciente'), 'Tentar novamente');
  await act(async () => { fireEvent.press(screen.getByText('Enviar orientação')); });
  await waitFor(() => expect(mockToast).toHaveBeenCalledWith(expect.objectContaining({ type: 'error' })));
  expect(screen.getByLabelText('Orientação ao paciente').props.value).toBe('Tentar novamente');
});
