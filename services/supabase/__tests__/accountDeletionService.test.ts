import { supabase } from '../../../lib/supabase';
import { accountDeletionService } from '../accountDeletionService';

jest.mock('../../../lib/supabase', () => ({ supabase: { from: jest.fn() } }));

const single = jest.fn();
const maybeSingle = jest.fn();
const eq = jest.fn(() => ({ maybeSingle }));
const select = jest.fn(() => ({ eq, single }));
const insert = jest.fn(() => ({ select }));
const requested_at = '2026-12-18T15:00:00Z';

beforeEach(() => {
    jest.clearAllMocks();
    (supabase.from as jest.Mock).mockReturnValue({ select, insert });
});

it('consulta somente o pedido da conta atual', async () => {
    maybeSingle.mockResolvedValueOnce({ data: null, error: null });
    await expect(accountDeletionService.getRequestedAt('first')).resolves.toBeNull();
    expect(supabase.from).toHaveBeenCalledWith('account_deletion_requests');
    expect(eq).toHaveBeenCalledWith('user_id', 'first');
    expect(insert).not.toHaveBeenCalled();
});

it('envia só o identificador e retorna a data gerada no servidor', async () => {
    single.mockResolvedValueOnce({ data: { requested_at }, error: null });
    await expect(accountDeletionService.requestDeletion('first')).resolves.toBe(requested_at);
    expect(insert).toHaveBeenCalledWith({ user_id: 'first' });
    expect(select).toHaveBeenCalledWith('requested_at');
});

it('recupera o pedido anterior após um envio duplicado', async () => {
    single.mockResolvedValueOnce({ error: { code: '23505' } });
    maybeSingle.mockResolvedValueOnce({ data: { requested_at }, error: null });
    await expect(accountDeletionService.requestDeletion('second')).resolves.toBe(requested_at);
    expect(eq).toHaveBeenCalledWith('user_id', 'second');
});

it('não confirma duplicata se não encontrou o pedido anterior', async () => {
    single.mockResolvedValueOnce({ error: { code: '23505' } });
    maybeSingle.mockResolvedValueOnce({ data: null, error: null });
    await expect(accountDeletionService.requestDeletion('first')).rejects.toEqual({ code: '23505' });
});

it('propaga erros da consulta e do envio sem tentar outra conta', async () => {
    const error = { code: '42501' };
    maybeSingle.mockResolvedValueOnce({ error });
    single.mockResolvedValueOnce({ error });
    await expect(accountDeletionService.getRequestedAt('first')).rejects.toEqual(error);
    await expect(accountDeletionService.requestDeletion('first')).rejects.toEqual(error);
    expect(eq).toHaveBeenCalledTimes(1);
});
