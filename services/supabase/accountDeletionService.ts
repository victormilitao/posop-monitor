import { supabase } from '../../lib/supabase';
import type { IAccountDeletionService } from '../types';

export class SupabaseAccountDeletionService implements IAccountDeletionService {
    async getRequestedAt(userId: string): Promise<string | null> {
        const { data, error } = await supabase
            .from('account_deletion_requests')
            .select('requested_at')
            .eq('user_id', userId)
            .maybeSingle();

        if (error) throw error;
        return data?.requested_at ?? null;
    }

    async requestDeletion(userId: string): Promise<string> {
        const { data, error } = await supabase
            .from('account_deletion_requests')
            .insert({ user_id: userId })
            .select('requested_at')
            .single();

        // A retry after a lost response must keep the original request and timestamp.
        if (error?.code === '23505') {
            const existing = await this.getRequestedAt(userId);
            if (existing) return existing;
        }
        if (error) throw error;
        return data.requested_at;
    }
}

export const accountDeletionService = new SupabaseAccountDeletionService();
