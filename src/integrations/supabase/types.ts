export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          id: number
          maintenance: boolean
          maintenance_message: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          maintenance?: boolean
          maintenance_message?: string
          updated_at?: string
        }
        Update: {
          id?: number
          maintenance?: boolean
          maintenance_message?: string
          updated_at?: string
        }
        Relationships: []
      }
      assistant_messages: {
        Row: {
          answer: string
          created_at: string
          id: string
          question: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer?: string
          created_at?: string
          id?: string
          question: string
          user_id: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          question?: string
          user_id?: string
        }
        Relationships: []
      }
      branches: {
        Row: {
          active: boolean
          city: string
          contact: string
          created_at: string
          email: string
          head: string
          id: string
          university: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          city: string
          contact?: string
          created_at?: string
          email?: string
          head?: string
          id?: string
          university?: string
        }
        Update: {
          active?: boolean
          city?: string
          contact?: string
          created_at?: string
          email?: string
          head?: string
          id?: string
          university?: string
        }
        Relationships: []
      }
      businesses: {
        Row: {
          active: boolean
          address: string
          category: string
          city: string
          created_at: string
          description: string
          email: string
          id: string
          logo_url: string | null
          name: string
          owner_id: string
          phone: string
          status: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address?: string
          category?: string
          city?: string
          created_at?: string
          description?: string
          email?: string
          id?: string
          logo_url?: string | null
          name: string
          owner_id: string
          phone?: string
          status?: string
        }
        Update: {
          active?: boolean
          address?: string
          category?: string
          city?: string
          created_at?: string
          description?: string
          email?: string
          id?: string
          logo_url?: string | null
          name?: string
          owner_id?: string
          phone?: string
          status?: string
        }
        Relationships: []
      }
      course_enrollments: {
        Row: {
          completed_lessons: number
          course_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_lessons?: number
          course_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          completed_lessons?: number
          course_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_quiz_attempts: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          id: string
          quiz_id: string
          score: number
          total: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          quiz_id: string
          score?: number
          total?: number
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          quiz_id?: string
          score?: number
          total?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_quiz_attempts_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "course_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      course_quizzes: {
        Row: {
          course_id: string
          created_at: string
          id: string
          questions: NonNullable<Json>
          title: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          questions?: NonNullable<Json>
          title?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          questions?: NonNullable<Json>
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_quizzes_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: true
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          active: boolean
          category: string
          contact: string
          created_at: string
          description: string
          id: string
          images: string[]
          instructor: string
          lesson_videos: string[]
          lessons: number
          status: string
          submitted_by: string | null
          title: string
          video_url: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string
          contact?: string
          created_at?: string
          description?: string
          id?: string
          images?: string[]
          instructor?: string
          lesson_videos?: string[]
          lessons?: number
          status?: string
          submitted_by?: string | null
          title: string
          video_url?: string
        }
        Update: {
          active?: boolean
          category?: string
          contact?: string
          created_at?: string
          description?: string
          id?: string
          images?: string[]
          instructor?: string
          lesson_videos?: string[]
          lessons?: number
          status?: string
          submitted_by?: string | null
          title?: string
          video_url?: string
        }
        Relationships: []
      }
      deal_redemptions: {
        Row: {
          business_id: string | null
          created_at: string
          deal_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          business_id?: string | null
          created_at?: string
          deal_id: string
          id?: string
          user_id: string
        }
        Update: {
          business_id?: string | null
          created_at?: string
          deal_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_redemptions_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_redemptions_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
        ]
      }
      deals: {
        Row: {
          active: boolean
          business_id: string | null
          category: string
          city: string
          created_at: string
          discount: string
          id: string
          partner: string
          staff_active: boolean
          status: string
          terms: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          business_id?: string | null
          category?: string
          city?: string
          created_at?: string
          discount?: string
          id?: string
          partner: string
          staff_active?: boolean
          status?: string
          terms?: string
        }
        Update: {
          active?: boolean
          business_id?: string | null
          category?: string
          city?: string
          created_at?: string
          discount?: string
          id?: string
          partner?: string
          staff_active?: boolean
          status?: string
          terms?: string
        }
        Relationships: [
          {
            foreignKeyName: "deals_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      event_registrations: {
        Row: {
          created_at: string
          event_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          active: boolean
          created_at: string
          date: string
          description: string
          id: string
          images: string[]
          org: string
          place: string
          time: string
          title: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          date?: string
          description?: string
          id?: string
          images?: string[]
          org?: string
          place?: string
          time?: string
          title: string
        }
        Update: {
          active?: boolean
          created_at?: string
          date?: string
          description?: string
          id?: string
          images?: string[]
          org?: string
          place?: string
          time?: string
          title?: string
        }
        Relationships: []
      }
      faqs: {
        Row: {
          active: boolean
          answer: string
          created_at: string
          id: string
          question: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          answer?: string
          created_at?: string
          id?: string
          question: string
        }
        Update: {
          active?: boolean
          answer?: string
          created_at?: string
          id?: string
          question?: string
        }
        Relationships: []
      }
      news: {
        Row: {
          active: boolean
          body: string
          created_at: string
          date: string
          id: string
          images: string[]
          title: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          body?: string
          created_at?: string
          date?: string
          id?: string
          images?: string[]
          title: string
        }
        Update: {
          active?: boolean
          body?: string
          created_at?: string
          date?: string
          id?: string
          images?: string[]
          title?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          created_at: string
          id: string
          items: NonNullable<Json>
          note: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          items?: NonNullable<Json>
          note?: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          items?: NonNullable<Json>
          note?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          active: boolean
          contact: string
          created_at: string
          description: string
          id: string
          images: string[]
          name: string
          price: string
          seller: string
          status: string
          submitted_by: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          contact?: string
          created_at?: string
          description?: string
          id?: string
          images?: string[]
          name: string
          price?: string
          seller?: string
          status?: string
          submitted_by?: string | null
        }
        Update: {
          active?: boolean
          contact?: string
          created_at?: string
          description?: string
          id?: string
          images?: string[]
          name?: string
          price?: string
          seller?: string
          status?: string
          submitted_by?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          city: string
          created_at: string
          department: string | null
          faculty: string
          full_name: string
          id: string
          member_code: string
          membership_active: boolean
          membership_expires: string | null
          phone: string
          student_number: string
          uni_email: string | null
          university: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          city?: string
          created_at?: string
          department?: string | null
          faculty?: string
          full_name: string
          id: string
          member_code?: string
          membership_active?: boolean
          membership_expires?: string | null
          phone?: string
          student_number?: string
          uni_email?: string | null
          university?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          city?: string
          created_at?: string
          department?: string | null
          faculty?: string
          full_name?: string
          id?: string
          member_code?: string
          membership_active?: boolean
          membership_expires?: string | null
          phone?: string
          student_number?: string
          uni_email?: string | null
          university?: string
          updated_at?: string
        }
        Relationships: []
      }
      scholarships: {
        Row: {
          active: boolean
          application_url: string
          country: string
          created_at: string
          deadline: string
          description: string
          eligibility: string
          id: string
          provider: string
          title: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          application_url?: string
          country?: string
          created_at?: string
          deadline?: string
          description?: string
          eligibility?: string
          id?: string
          provider?: string
          title: string
        }
        Update: {
          active?: boolean
          application_url?: string
          country?: string
          created_at?: string
          deadline?: string
          description?: string
          eligibility?: string
          id?: string
          provider?: string
          title?: string
        }
        Relationships: []
      }
      student_complaints: {
        Row: {
          anonymous: boolean
          attachment_name: string | null
          attachment_path: string | null
          attachment_size: number | null
          body: string
          created_at: string
          id: string
          status: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          anonymous?: boolean
          attachment_name?: string | null
          attachment_path?: string | null
          attachment_size?: number | null
          body: string
          created_at?: string
          id?: string
          status?: string
          title: string
          user_id?: string | null
        }
        Update: {
          anonymous?: boolean
          attachment_name?: string | null
          attachment_path?: string | null
          attachment_size?: number | null
          body?: string
          created_at?: string
          id?: string
          status?: string
          title?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      app_maintenance_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          maintenance: boolean
          maintenance_message: string
        }[]
      }
      business_is_approved: { Args: { _business_id: string }; Returns: boolean }
      can_edit_content: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      owns_approved_business: {
        Args: { _business_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user" | "editor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user", "editor"],
    },
  },
} as const
