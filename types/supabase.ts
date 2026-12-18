export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      account_deletion_requests: {
        Row: { user_id: string; requested_at: string }
        Insert: { user_id: string; requested_at?: string }
        Update: { user_id?: string; requested_at?: string }
        Relationships: []
      }
      alerts: {
        Row: {
          created_at: string
          id: string
          is_resolved: boolean | null
          message: string | null
          patient_id: string | null
          severity: string | null
          surgery_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          is_resolved?: boolean | null
          message?: string | null
          patient_id?: string | null
          severity?: string | null
          surgery_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_resolved?: boolean | null
          message?: string | null
          patient_id?: string | null
          severity?: string | null
          surgery_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "alerts_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alerts_surgery_id_fkey"
            columns: ["surgery_id"]
            isOneToOne: false
            referencedRelation: "surgeries"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_reports: {
        Row: {
          answers: Json | null
          created_at: string
          date: string | null
          id: string
          pain_level: number | null
          surgery_id: string | null
          symptoms: Json | null
        }
        Insert: {
          answers?: Json | null
          created_at?: string
          date?: string | null
          id?: string
          pain_level?: number | null
          surgery_id?: string | null
          symptoms?: Json | null
        }
        Update: {
          answers?: Json | null
          created_at?: string
          date?: string | null
          id?: string
          pain_level?: number | null
          surgery_id?: string | null
          symptoms?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "daily_reports_surgery_id_fkey"
            columns: ["surgery_id"]
            isOneToOne: false
            referencedRelation: "surgeries"
            referencedColumns: ["id"]
          },
        ]
      }
      patients: {
        Row: {
          created_at: string
          doctor_id: string | null
          id: string
          surgery_id: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string
          doctor_id?: string | null
          id: string
          surgery_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          doctor_id?: string | null
          id?: string
          surgery_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "patients_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patients_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patients_surgery_id_fkey"
            columns: ["surgery_id"]
            isOneToOne: false
            referencedRelation: "surgeries"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          cpf: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          phone_personal: string | null
          display_name: string | null
          specialty: string | null
          rqe: string | null
          crm: string | null
          role: string | null
          sex: string | null
          updated_at: string | null
        }
        Insert: {
          cpf?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          phone_personal?: string | null
          display_name?: string | null
          specialty?: string | null
          rqe?: string | null
          crm?: string | null
          role?: string | null
          sex?: string | null
          updated_at?: string | null
        }
        Update: {
          cpf?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          phone_personal?: string | null
          display_name?: string | null
          specialty?: string | null
          rqe?: string | null
          crm?: string | null
          role?: string | null
          sex?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      question_options: {
        Row: {
          created_at: string
          display_order: number | null
          id: string
          is_abnormal: boolean | null
          label: string
          question_id: string
          value: string
        }
        Insert: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_abnormal?: boolean | null
          label: string
          question_id: string
          value: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          id?: string
          is_abnormal?: boolean | null
          label?: string
          question_id?: string
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_options_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          created_at: string
          id: string
          input_type: string
          is_active: boolean | null
          metadata: Json | null
          text: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          input_type: string
          is_active?: boolean | null
          metadata?: Json | null
          text: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          input_type: string
          is_active?: boolean | null
          metadata?: Json | null
          text: string
          updated_at?: string | null
        }
        Relationships: []
      }
      surgeries: {
        Row: {
          created_at: string
          contact_phone: string | null
          contact_phone_business: string | null
          doctor_id: string
          follow_up_days: number | null
          has_drain: boolean
          hospital: string | null
          id: string
          notes: string | null
          patient_id: string
          medical_status: 'stable' | 'warning' | 'critical' | null
          status: string
          surgery_date: string
          surgery_type_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string
          contact_phone?: string | null
          contact_phone_business?: string | null
          doctor_id: string
          follow_up_days?: number | null
          has_drain?: boolean
          hospital?: string | null
          id?: string
          medical_status: 'stable' | 'warning' | 'critical' | null
          notes?: string | null
          patient_id: string
          status?: string
          surgery_date: string
          surgery_type_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          contact_phone?: string | null
          contact_phone_business?: string | null
          doctor_id?: string
          follow_up_days?: number | null
          has_drain?: boolean
          hospital?: string | null
          id?: string
          medical_status?: 'stable' | 'warning' | 'critical' | null
          notes?: string | null
          patient_id?: string
          status?: string
          surgery_date?: string
          surgery_type_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "surgeries_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "surgeries_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "surgeries_surgery_type_id_fkey"
            columns: ["surgery_type_id"]
            isOneToOne: false
            referencedRelation: "surgery_types"
            referencedColumns: ["id"]
          },
        ]
      }
      surgery_questions: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean | null
          question_id: string
          surgery_type_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string
          display_order: number
          id?: string
          is_active?: boolean | null
          question_id: string
          surgery_type_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean | null
          question_id?: string
          surgery_type_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "surgery_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "surgery_questions_surgery_type_id_fkey"
            columns: ["surgery_type_id"]
            isOneToOne: false
            referencedRelation: "surgery_types"
            referencedColumns: ["id"]
          },
        ]
      }
      surgery_types: {
        Row: {
          applicable_sex: 'M' | 'F' | 'both'
          created_at: string
          description: string | null
          expected_recovery_days: number | null
          id: string
          is_active: boolean | null
          name: string
          updated_at: string | null
        }
        Insert: {
          applicable_sex?: 'M' | 'F' | 'both'
          created_at?: string
          description?: string | null
          expected_recovery_days?: number | null
          id?: string
          is_active?: boolean | null
          name: string
          updated_at?: string | null
        }
        Update: {
          applicable_sex?: 'M' | 'F' | 'both'
          created_at?: string
          description?: string | null
          expected_recovery_days?: number | null
          id?: string
          is_active?: boolean | null
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      surgery_type_signs: {
        Row: {
          id: string
          surgery_type_id: string
          category: string
          description: string
          display_order: number
          created_at: string
        }
        Insert: {
          id?: string
          surgery_type_id: string
          category: string
          description: string
          display_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          surgery_type_id?: string
          category?: string
          description?: string
          display_order?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "surgery_type_signs_surgery_type_id_fkey"
            columns: ["surgery_type_id"]
            isOneToOne: false
            referencedRelation: "surgery_types"
            referencedColumns: ["id"]
          },
        ]
      }
      surgery_type_phase_guidelines: {
        Row: {
          id: string
          surgery_type_id: string
          phase_start_day: number
          phase_end_day: number | null
          phase_title: string
          phase_subtitle: string | null
          items: Json
          highlight_text: string | null
          display_order: number
          created_at: string
        }
        Insert: {
          id?: string
          surgery_type_id: string
          phase_start_day: number
          phase_end_day?: number | null
          phase_title: string
          phase_subtitle?: string | null
          items?: Json
          highlight_text?: string | null
          display_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          surgery_type_id?: string
          phase_start_day?: number
          phase_end_day?: number | null
          phase_title?: string
          phase_subtitle?: string | null
          items?: Json
          highlight_text?: string | null
          display_order?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "surgery_type_phase_guidelines_surgery_type_id_fkey"
            columns: ["surgery_type_id"]
            isOneToOne: false
            referencedRelation: "surgery_types"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_photos: {
        Row: {
          id: string
          patient_id: string
          surgery_id: string
          photo_date: string
          storage_path: string
          created_at: string
        }
        Insert: {
          id?: string
          patient_id: string
          surgery_id: string
          photo_date?: string
          storage_path: string
          created_at?: string
        }
        Update: {
          id?: string
          patient_id?: string
          surgery_id?: string
          photo_date?: string
          storage_path?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "patient_photos_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_photos_surgery_id_fkey"
            columns: ["surgery_id"]
            isOneToOne: false
            referencedRelation: "surgeries"
            referencedColumns: ["id"]
          },
        ]
      }
      doctor_orientations: {
        Row: {
          id: string
          surgery_id: string
          doctor_id: string
          report_id?: string | null
          severity?: "critical" | "warning" | null
          content: string
          created_at: string
          updated_at: string | null
        }
        Insert: {
          id?: string
          surgery_id: string
          doctor_id: string
          report_id?: string | null
          severity?: "critical" | "warning" | null
          content: string
          created_at?: string
          updated_at?: string | null
        }
        Update: {
          id?: string
          surgery_id?: string
          doctor_id?: string
          report_id?: string | null
          severity?: "critical" | "warning" | null
          content?: string
          created_at?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "doctor_orientations_surgery_id_fkey"
            columns: ["surgery_id"]
            isOneToOne: false
            referencedRelation: "surgeries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_orientations_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      device_tokens: {
        Row: {
          id: string
          user_id: string
          push_token: string
          platform: string
          is_active: boolean
          created_at: string
          updated_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          push_token: string
          platform: string
          is_active?: boolean
          created_at?: string
          updated_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          push_token?: string
          platform?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "device_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: string
          title: string
          body: string
          data: Record<string, unknown>
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: string
          title: string
          body: string
          data?: Record<string, unknown>
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: string
          title?: string
          body?: string
          data?: Record<string, unknown>
          is_read?: boolean
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
  | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
  | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
  ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
    Database[PublicTableNameOrOptions["schema"]]["Views"])
  : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
    Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
  ? R
  : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
    PublicSchema["Views"])
  ? (PublicSchema["Tables"] &
    PublicSchema["Views"])[PublicTableNameOrOptions] extends {
      Row: infer R
    }
  ? R
  : never
  : never

export type TablesInsert<
  PublicTableNameOrOptions extends
  | keyof PublicSchema["Tables"]
  | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
  ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
  : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
    Insert: infer I
  }
  ? I
  : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
  ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
    Insert: infer I
  }
  ? I
  : never
  : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
  | keyof PublicSchema["Tables"]
  | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
  ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
  : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
    Update: infer U
  }
  ? U
  : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
  ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
    Update: infer U
  }
  ? U
  : never
  : never

export type Enums<
  PublicEnumNameOrOptions extends
  | keyof PublicSchema["Enums"]
  | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
  ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
  : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
  ? PublicSchema["Enums"][PublicEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
  | keyof PublicSchema["CompositeTypes"]
  | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
  ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
  : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
  ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
