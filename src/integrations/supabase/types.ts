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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      affiliate_clicks: {
        Row: {
          created_at: string
          id: string
          link_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          link_id: string
        }
        Update: {
          created_at?: string
          id?: string
          link_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_clicks_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "affiliate_links"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliate_conversions: {
        Row: {
          affiliate_id: string
          commission_cents: number
          commission_rate: number
          created_at: string
          id: string
          link_id: string
          material_id: string
          order_ref: string
          sale_amount_cents: number
          status: Database["public"]["Enums"]["conversion_status"]
          supplier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          affiliate_id: string
          commission_cents: number
          commission_rate: number
          created_at?: string
          id?: string
          link_id: string
          material_id: string
          order_ref: string
          sale_amount_cents: number
          status?: Database["public"]["Enums"]["conversion_status"]
          supplier_id: string
          updated_at?: string
        }
        Update: {
          affiliate_id?: string
          commission_cents?: number
          commission_rate?: number
          created_at?: string
          id?: string
          link_id?: string
          material_id?: string
          order_ref?: string
          sale_amount_cents?: number
          status?: Database["public"]["Enums"]["conversion_status"]
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_conversions_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "affiliate_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "affiliate_conversions_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "curated_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "affiliate_conversions_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliate_links: {
        Row: {
          affiliate_id: string
          code: string
          created_at: string
          id: string
          material_id: string
          project_label: string
        }
        ComputedFields: never
        Insert: {
          affiliate_id: string
          code?: string
          created_at?: string
          id?: string
          material_id: string
          project_label?: string
        }
        Update: {
          affiliate_id?: string
          code?: string
          created_at?: string
          id?: string
          material_id?: string
          project_label?: string
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_links_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "curated_materials"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_slots: {
        Row: {
          capacity: number
          created_at: string
          ends_at: string
          id: string
          is_available: boolean
          professional_id: string | null
          starts_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          capacity?: number
          created_at?: string
          ends_at: string
          id?: string
          is_available?: boolean
          professional_id?: string | null
          starts_at: string
          updated_at?: string
        }
        Update: {
          capacity?: number
          created_at?: string
          ends_at?: string
          id?: string
          is_available?: boolean
          professional_id?: string | null
          starts_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      briefing_files: {
        Row: {
          briefing_id: string
          category: string
          client_id: string
          created_at: string
          file_name: string
          id: string
          mime_type: string | null
          size_bytes: number | null
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          briefing_id: string
          category?: string
          client_id: string
          created_at?: string
          file_name: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path: string
        }
        Update: {
          briefing_id?: string
          category?: string
          client_id?: string
          created_at?: string
          file_name?: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "briefing_files_briefing_id_fkey"
            columns: ["briefing_id"]
            isOneToOne: false
            referencedRelation: "briefings"
            referencedColumns: ["id"]
          },
        ]
      }
      briefing_people: {
        Row: {
          age: string | null
          briefing_id: string
          created_at: string
          id: string
          name: string | null
          notes: string | null
          occupation: string | null
          relation: string | null
          usage: string | null
        }
        ComputedFields: never
        Insert: {
          age?: string | null
          briefing_id: string
          created_at?: string
          id?: string
          name?: string | null
          notes?: string | null
          occupation?: string | null
          relation?: string | null
          usage?: string | null
        }
        Update: {
          age?: string | null
          briefing_id?: string
          created_at?: string
          id?: string
          name?: string | null
          notes?: string | null
          occupation?: string | null
          relation?: string | null
          usage?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "briefing_people_briefing_id_fkey"
            columns: ["briefing_id"]
            isOneToOne: false
            referencedRelation: "briefings"
            referencedColumns: ["id"]
          },
        ]
      }
      briefing_rooms: {
        Row: {
          briefing_id: string
          created_at: string
          id: string
          name: string
          needs: NonNullable<Json>
          room_key: string
        }
        ComputedFields: never
        Insert: {
          briefing_id: string
          created_at?: string
          id?: string
          name: string
          needs?: NonNullable<Json>
          room_key: string
        }
        Update: {
          briefing_id?: string
          created_at?: string
          id?: string
          name?: string
          needs?: NonNullable<Json>
          room_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "briefing_rooms_briefing_id_fkey"
            columns: ["briefing_id"]
            isOneToOne: false
            referencedRelation: "briefings"
            referencedColumns: ["id"]
          },
        ]
      }
      briefing_visual_options: {
        Row: {
          colors: string[]
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          kind: string
          name: string
          sort_order: number
          tags: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          colors?: string[]
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          kind: string
          name: string
          sort_order?: number
          tags?: string[]
          updated_at?: string
        }
        Update: {
          colors?: string[]
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          kind?: string
          name?: string
          sort_order?: number
          tags?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      briefings: {
        Row: {
          admin_notes: string | null
          aesthetic_profile: string | null
          ai_summary: Json | null
          answers: NonNullable<Json>
          client_id: string
          consents: Json | null
          created_at: string
          current_step: number
          eco_holistic: Json | null
          id: string
          progress: number
          project_dna: Json | null
          project_id: string
          schema_version: number
          status: string
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          aesthetic_profile?: string | null
          ai_summary?: Json | null
          answers?: NonNullable<Json>
          client_id: string
          consents?: Json | null
          created_at?: string
          current_step?: number
          eco_holistic?: Json | null
          id?: string
          progress?: number
          project_dna?: Json | null
          project_id: string
          schema_version?: number
          status?: string
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          aesthetic_profile?: string | null
          ai_summary?: Json | null
          answers?: NonNullable<Json>
          client_id?: string
          consents?: Json | null
          created_at?: string
          current_step?: number
          eco_holistic?: Json | null
          id?: string
          progress?: number
          project_dna?: Json | null
          project_id?: string
          schema_version?: number
          status?: string
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "briefings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      construction_inquiries: {
        Row: {
          admin_notes: string | null
          appointment_slot_id: string | null
          city: string
          client_id: string
          construction_description: string
          created_at: string
          desired_timeline: string
          email: string
          full_name: string
          id: string
          phone: string
          postal_code: string
          service_scope: Database["public"]["Enums"]["construction_scope"]
          state: string
          status: Database["public"]["Enums"]["construction_inquiry_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          appointment_slot_id?: string | null
          city: string
          client_id: string
          construction_description: string
          created_at?: string
          desired_timeline: string
          email: string
          full_name: string
          id?: string
          phone: string
          postal_code: string
          service_scope: Database["public"]["Enums"]["construction_scope"]
          state: string
          status?: Database["public"]["Enums"]["construction_inquiry_status"]
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          appointment_slot_id?: string | null
          city?: string
          client_id?: string
          construction_description?: string
          created_at?: string
          desired_timeline?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string
          postal_code?: string
          service_scope?: Database["public"]["Enums"]["construction_scope"]
          state?: string
          status?: Database["public"]["Enums"]["construction_inquiry_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "construction_inquiries_appointment_slot_id_fkey"
            columns: ["appointment_slot_id"]
            isOneToOne: true
            referencedRelation: "appointment_slots"
            referencedColumns: ["id"]
          },
        ]
      }
      curated_materials: {
        Row: {
          affiliate_url: string
          attributes: NonNullable<Json>
          category: string
          commission_rate: number
          created_at: string
          description: string | null
          eco_index: number
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          supplier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          affiliate_url: string
          attributes?: NonNullable<Json>
          category: string
          commission_rate?: number
          created_at?: string
          description?: string | null
          eco_index: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          supplier_id: string
          updated_at?: string
        }
        Update: {
          affiliate_url?: string
          attributes?: NonNullable<Json>
          category?: string
          commission_rate?: number
          created_at?: string
          description?: string | null
          eco_index?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "curated_materials_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      diagnosticos: {
        Row: {
          created_at: string
          id: string
          imagem_original_url: string | null
          imagem_transformada_url: string | null
          indice_regeneracao: number | null
          nivel: number | null
          project_id: string | null
          respostas: NonNullable<Json>
          resultado: Json | null
          status: string
          tipo_ambiente: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          imagem_original_url?: string | null
          imagem_transformada_url?: string | null
          indice_regeneracao?: number | null
          nivel?: number | null
          project_id?: string | null
          respostas?: NonNullable<Json>
          resultado?: Json | null
          status?: string
          tipo_ambiente: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          imagem_original_url?: string | null
          imagem_transformada_url?: string | null
          indice_regeneracao?: number | null
          nivel?: number | null
          project_id?: string | null
          respostas?: NonNullable<Json>
          resultado?: Json | null
          status?: string
          tipo_ambiente?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagnosticos_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      dossie_subscription_plans: {
        Row: {
          amount_cents: number
          billing_interval: string
          commitment_months: number
          created_at: string
          is_active: boolean
          monthly_cents: number
          name: string
          price_id: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          billing_interval: string
          commitment_months?: number
          created_at?: string
          is_active?: boolean
          monthly_cents: number
          name: string
          price_id: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          amount_cents?: number
          billing_interval?: string
          commitment_months?: number
          created_at?: string
          is_active?: boolean
          monthly_cents?: number
          name?: string
          price_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      eco_historical_access: {
        Row: {
          ambiente: string | null
          created_at: string
          expires_at: string | null
          id: string
          source_user_id: string
          stripe_session_id: string | null
        }
        ComputedFields: never
        Insert: {
          ambiente?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          source_user_id: string
          stripe_session_id?: string | null
        }
        Update: {
          ambiente?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          source_user_id?: string
          stripe_session_id?: string | null
        }
        Relationships: []
      }
      eco_import_identities: {
        Row: {
          auth_user_id: string | null
          created_at: string
          email: string
          id: string
          source_user_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          auth_user_id?: string | null
          created_at?: string
          email: string
          id?: string
          source_user_id: string
          verified_at?: string | null
        }
        Update: {
          auth_user_id?: string | null
          created_at?: string
          email?: string
          id?: string
          source_user_id?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      eco_ledger: {
        Row: {
          amount: number
          created_at: string
          id: string
          reason: string
          ref: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          reason: string
          ref: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          reason?: string
          ref?: string
          user_id?: string
        }
        Relationships: []
      }
      email_contacts: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          original_created_at: string | null
          phone: string | null
          source: string
          subscriber_status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          original_created_at?: string | null
          phone?: string | null
          source?: string
          subscriber_status?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          original_created_at?: string | null
          phone?: string | null
          source?: string
          subscriber_status?: string
        }
        Relationships: []
      }
      feedbacks: {
        Row: {
          created_at: string
          diagnostico_id: string | null
          id: string
          mensagem: string
          nota: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diagnostico_id?: string | null
          id?: string
          mensagem: string
          nota?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          diagnostico_id?: string | null
          id?: string
          mensagem?: string
          nota?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "feedbacks_diagnostico_id_fkey"
            columns: ["diagnostico_id"]
            isOneToOne: false
            referencedRelation: "diagnosticos"
            referencedColumns: ["id"]
          },
        ]
      }
      holidays: {
        Row: {
          day: string
          name: string
        }
        ComputedFields: never
        Insert: {
          day: string
          name: string
        }
        Update: {
          day?: string
          name?: string
        }
        Relationships: []
      }
      partner_applications: {
        Row: {
          category: string | null
          city: string | null
          cpf: string | null
          created_at: string
          display_name: string
          document: string | null
          document_path: string | null
          id: string
          kind: Database["public"]["Enums"]["partner_kind"]
          message: string | null
          phone: string | null
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          selfie_path: string | null
          status: Database["public"]["Enums"]["review_status"]
          supplier_id: string | null
          updated_at: string
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          city?: string | null
          cpf?: string | null
          created_at?: string
          display_name: string
          document?: string | null
          document_path?: string | null
          id?: string
          kind: Database["public"]["Enums"]["partner_kind"]
          message?: string | null
          phone?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selfie_path?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          supplier_id?: string | null
          updated_at?: string
          user_id: string
          website?: string | null
        }
        Update: {
          category?: string | null
          city?: string | null
          cpf?: string | null
          created_at?: string
          display_name?: string
          document?: string | null
          document_path?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["partner_kind"]
          message?: string | null
          phone?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selfie_path?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          supplier_id?: string | null
          updated_at?: string
          user_id?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_applications_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      payout_accounts: {
        Row: {
          account: string | null
          agency: string | null
          bank: string | null
          document_path: string
          holder_cpf: string
          holder_name: string
          pix_key: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account?: string | null
          agency?: string | null
          bank?: string | null
          document_path: string
          holder_cpf: string
          holder_name: string
          pix_key?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          account?: string | null
          agency?: string | null
          bank?: string | null
          document_path?: string
          holder_cpf?: string
          holder_name?: string
          pix_key?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      product_submissions: {
        Row: {
          category: string
          commission_rate: number
          created_at: string
          description: string | null
          eco_index: number | null
          id: string
          image_url: string | null
          material_id: string | null
          name: string
          product_url: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["review_status"]
          submitted_by: string
          supplier_id: string
          sustainability_notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          commission_rate: number
          created_at?: string
          description?: string | null
          eco_index?: number | null
          id?: string
          image_url?: string | null
          material_id?: string | null
          name: string
          product_url: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          submitted_by: string
          supplier_id: string
          sustainability_notes?: string | null
          updated_at?: string
        }
        Update: {
          category?: string
          commission_rate?: number
          created_at?: string
          description?: string | null
          eco_index?: number | null
          id?: string
          image_url?: string | null
          material_id?: string | null
          name?: string
          product_url?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          submitted_by?: string
          supplier_id?: string
          sustainability_notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_submissions_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "curated_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_submissions_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_type: Database["public"]["Enums"]["app_role"]
          avatar_path: string | null
          avatar_url: string | null
          city: string | null
          created_at: string
          full_name: string
          id: string
          phone: string | null
          registration_category: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_type?: Database["public"]["Enums"]["app_role"]
          avatar_path?: string | null
          avatar_url?: string | null
          city?: string | null
          created_at?: string
          full_name: string
          id?: string
          phone?: string | null
          registration_category?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          account_type?: Database["public"]["Enums"]["app_role"]
          avatar_path?: string | null
          avatar_url?: string | null
          city?: string | null
          created_at?: string
          full_name?: string
          id?: string
          phone?: string | null
          registration_category?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_files: {
        Row: {
          category: string
          created_at: string
          external_url: string | null
          id: string
          project_id: string
          stage: string
          storage_path: string | null
          title: string
          uploaded_by: string
          version: number
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          external_url?: string | null
          id?: string
          project_id: string
          stage?: string
          storage_path?: string | null
          title: string
          uploaded_by?: string
          version?: number
        }
        Update: {
          category?: string
          created_at?: string
          external_url?: string | null
          id?: string
          project_id?: string
          stage?: string
          storage_path?: string | null
          title?: string
          uploaded_by?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "project_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_status_history: {
        Row: {
          changed_by: string
          created_at: string
          id: string
          note: string | null
          project_id: string
          status: Database["public"]["Enums"]["project_status"]
        }
        ComputedFields: never
        Insert: {
          changed_by: string
          created_at?: string
          id?: string
          note?: string | null
          project_id: string
          status: Database["public"]["Enums"]["project_status"]
        }
        Update: {
          changed_by?: string
          created_at?: string
          id?: string
          note?: string | null
          project_id?: string
          status?: Database["public"]["Enums"]["project_status"]
        }
        Relationships: [
          {
            foreignKeyName: "project_status_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          booking_id: string | null
          briefing_meeting_done_at: string | null
          client_id: string
          created_at: string
          delivery_business_days: number | null
          delivery_mode: string
          due_date: string | null
          eco_index: number | null
          first_delivery_due: string | null
          id: string
          internal_notes: string | null
          name: string
          next_action: string | null
          professional_id: string | null
          progress: number
          service_name: string
          status: Database["public"]["Enums"]["project_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          briefing_meeting_done_at?: string | null
          client_id: string
          created_at?: string
          delivery_business_days?: number | null
          delivery_mode?: string
          due_date?: string | null
          eco_index?: number | null
          first_delivery_due?: string | null
          id?: string
          internal_notes?: string | null
          name: string
          next_action?: string | null
          professional_id?: string | null
          progress?: number
          service_name: string
          status?: Database["public"]["Enums"]["project_status"]
          updated_at?: string
        }
        Update: {
          booking_id?: string | null
          briefing_meeting_done_at?: string | null
          client_id?: string
          created_at?: string
          delivery_business_days?: number | null
          delivery_mode?: string
          due_date?: string | null
          eco_index?: number | null
          first_delivery_due?: string | null
          id?: string
          internal_notes?: string | null
          name?: string
          next_action?: string | null
          professional_id?: string | null
          progress?: number
          service_name?: string
          status?: Database["public"]["Enums"]["project_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "service_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_attributions: {
        Row: {
          affiliate_id: string
          created_at: string
          id: string
          link_id: string
          referred_user_id: string
        }
        ComputedFields: never
        Insert: {
          affiliate_id: string
          created_at?: string
          id?: string
          link_id: string
          referred_user_id: string
        }
        Update: {
          affiliate_id?: string
          created_at?: string
          id?: string
          link_id?: string
          referred_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_attributions_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "referral_links"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_clicks: {
        Row: {
          affiliate_id: string
          created_at: string
          id: string
          link_id: string
        }
        ComputedFields: never
        Insert: {
          affiliate_id: string
          created_at?: string
          id?: string
          link_id: string
        }
        Update: {
          affiliate_id?: string
          created_at?: string
          id?: string
          link_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_clicks_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "referral_links"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_commissions: {
        Row: {
          affiliate_id: string
          booking_id: string
          commission_cents: number
          commission_rate: number
          created_at: string
          id: string
          link_id: string
          paid_at: string | null
          payout_date: string
          plan_name: string
          sale_cents: number
          status: string
        }
        ComputedFields: never
        Insert: {
          affiliate_id: string
          booking_id: string
          commission_cents: number
          commission_rate: number
          created_at?: string
          id?: string
          link_id: string
          paid_at?: string | null
          payout_date: string
          plan_name: string
          sale_cents: number
          status?: string
        }
        Update: {
          affiliate_id?: string
          booking_id?: string
          commission_cents?: number
          commission_rate?: number
          created_at?: string
          id?: string
          link_id?: string
          paid_at?: string | null
          payout_date?: string
          plan_name?: string
          sale_cents?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_commissions_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "service_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_commissions_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "referral_links"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_links: {
        Row: {
          affiliate_id: string
          code: string
          created_at: string
          id: string
          plan_slug: string
        }
        ComputedFields: never
        Insert: {
          affiliate_id: string
          code?: string
          created_at?: string
          id?: string
          plan_slug: string
        }
        Update: {
          affiliate_id?: string
          code?: string
          created_at?: string
          id?: string
          plan_slug?: string
        }
        Relationships: []
      }
      revision_requests: {
        Row: {
          client_id: string
          created_at: string
          id: string
          message: string
          project_id: string
          response: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string
          created_at?: string
          id?: string
          message: string
          project_id: string
          response?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          message?: string
          project_id?: string
          response?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "revision_requests_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      service_bookings: {
        Row: {
          add_extra_room: boolean
          address_complement: string | null
          appointment_slot_id: string | null
          checkout_session_id: string | null
          city: string | null
          client_id: string
          created_at: string
          email: string | null
          extra_room_count: number
          extra_room_price_cents: number | null
          full_name: string | null
          id: string
          neighborhood: string | null
          oversize_fee_cents: number
          paid_at: string | null
          payment_reference: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          phone: string | null
          plan_id: string
          plan_option_id: string
          postal_code: string | null
          professional_id: string | null
          property_type: string | null
          room_count: number
          rooms: NonNullable<Json>
          state: string | null
          status: Database["public"]["Enums"]["booking_status"]
          street: string | null
          street_number: string | null
          subtotal_cents: number | null
          total_cents: number | null
          updated_at: string
          urgent_delivery: boolean
          urgent_fee_cents: number
        }
        ComputedFields: never
        Insert: {
          add_extra_room?: boolean
          address_complement?: string | null
          appointment_slot_id?: string | null
          checkout_session_id?: string | null
          city?: string | null
          client_id: string
          created_at?: string
          email?: string | null
          extra_room_count?: number
          extra_room_price_cents?: number | null
          full_name?: string | null
          id?: string
          neighborhood?: string | null
          oversize_fee_cents?: number
          paid_at?: string | null
          payment_reference?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          phone?: string | null
          plan_id: string
          plan_option_id: string
          postal_code?: string | null
          professional_id?: string | null
          property_type?: string | null
          room_count?: number
          rooms?: NonNullable<Json>
          state?: string | null
          status?: Database["public"]["Enums"]["booking_status"]
          street?: string | null
          street_number?: string | null
          subtotal_cents?: number | null
          total_cents?: number | null
          updated_at?: string
          urgent_delivery?: boolean
          urgent_fee_cents?: number
        }
        Update: {
          add_extra_room?: boolean
          address_complement?: string | null
          appointment_slot_id?: string | null
          checkout_session_id?: string | null
          city?: string | null
          client_id?: string
          created_at?: string
          email?: string | null
          extra_room_count?: number
          extra_room_price_cents?: number | null
          full_name?: string | null
          id?: string
          neighborhood?: string | null
          oversize_fee_cents?: number
          paid_at?: string | null
          payment_reference?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          phone?: string | null
          plan_id?: string
          plan_option_id?: string
          postal_code?: string | null
          professional_id?: string | null
          property_type?: string | null
          room_count?: number
          rooms?: NonNullable<Json>
          state?: string | null
          status?: Database["public"]["Enums"]["booking_status"]
          street?: string | null
          street_number?: string | null
          subtotal_cents?: number | null
          total_cents?: number | null
          updated_at?: string
          urgent_delivery?: boolean
          urgent_fee_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "service_bookings_appointment_slot_id_fkey"
            columns: ["appointment_slot_id"]
            isOneToOne: false
            referencedRelation: "appointment_slots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_bookings_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "service_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_bookings_plan_option_id_fkey"
            columns: ["plan_option_id"]
            isOneToOne: false
            referencedRelation: "service_plan_options"
            referencedColumns: ["id"]
          },
        ]
      }
      service_plan_options: {
        Row: {
          compare_at_price_cents: number | null
          created_at: string
          delivery_days: number | null
          description: string | null
          extra_room_price_cents: number
          id: string
          includes_3d: boolean
          includes_material_list: boolean
          includes_tour: boolean
          installments: number
          is_starting_price: boolean
          meetings: number | null
          oversize_step_cents: number
          oversize_step_m2: number
          plan_id: string
          price_cents: number | null
          price_per_room: boolean
          revisions: number | null
          room_area_limit_m2: number
          rooms_label: string
          sort_order: number
          updated_at: string
          urgent_delivery_days: number | null
          urgent_fee_cents: number
        }
        ComputedFields: never
        Insert: {
          compare_at_price_cents?: number | null
          created_at?: string
          delivery_days?: number | null
          description?: string | null
          extra_room_price_cents?: number
          id?: string
          includes_3d?: boolean
          includes_material_list?: boolean
          includes_tour?: boolean
          installments?: number
          is_starting_price?: boolean
          meetings?: number | null
          oversize_step_cents?: number
          oversize_step_m2?: number
          plan_id: string
          price_cents?: number | null
          price_per_room?: boolean
          revisions?: number | null
          room_area_limit_m2?: number
          rooms_label: string
          sort_order?: number
          updated_at?: string
          urgent_delivery_days?: number | null
          urgent_fee_cents?: number
        }
        Update: {
          compare_at_price_cents?: number | null
          created_at?: string
          delivery_days?: number | null
          description?: string | null
          extra_room_price_cents?: number
          id?: string
          includes_3d?: boolean
          includes_material_list?: boolean
          includes_tour?: boolean
          installments?: number
          is_starting_price?: boolean
          meetings?: number | null
          oversize_step_cents?: number
          oversize_step_m2?: number
          plan_id?: string
          price_cents?: number | null
          price_per_room?: boolean
          revisions?: number | null
          room_area_limit_m2?: number
          rooms_label?: string
          sort_order?: number
          updated_at?: string
          urgent_delivery_days?: number | null
          urgent_fee_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "service_plan_options_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "service_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      service_plans: {
        Row: {
          badge: string | null
          created_at: string
          cta_label: string
          deliverables: string[]
          description: string
          footnote: string | null
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          slug: string
          sort_order: number
          tagline: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          badge?: string | null
          created_at?: string
          cta_label?: string
          deliverables?: string[]
          description?: string
          footnote?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          slug: string
          sort_order?: number
          tagline?: string
          updated_at?: string
        }
        Update: {
          badge?: string | null
          created_at?: string
          cta_label?: string
          deliverables?: string[]
          description?: string
          footnote?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          slug?: string
          sort_order?: number
          tagline?: string
          updated_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      supplier_secrets: {
        Row: {
          created_at: string
          supplier_id: string
          webhook_secret: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          supplier_id: string
          webhook_secret?: string
        }
        Update: {
          created_at?: string
          supplier_id?: string
          webhook_secret?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_secrets_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: true
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          category: string
          city: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
          owner_id: string | null
          slug: string
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          city?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          owner_id?: string | null
          slug: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          category?: string
          city?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          owner_id?: string | null
          slug?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          author_name: string
          context: string | null
          created_at: string
          id: string
          is_active: boolean
          project_label: string | null
          quote: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_name: string
          context?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          project_label?: string | null
          quote: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          author_name?: string
          context?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          project_label?: string | null
          quote?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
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
      add_business_days: {
        Args: { _days: number; _start: string }
        Returns: string
      }
      admin_list_registrants: {
        Args: Record<PropertyKey, never>
        Returns: {
          application_status: string
          avatar_path: string
          category: string
          city: string
          created_at: string
          email: string
          email_confirmed: boolean
          full_name: string
          phone: string
          user_id: string
        }[]
      }
      confirm_briefing_meeting: {
        Args: { _done_on?: string; _project_id: string }
        Returns: string
      }
      has_dossie_access: {
        Args: { _env: string; _user_id: string }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_approved_affiliate: { Args: { _uid: string }; Returns: boolean }
      list_professionals: {
        Args: Record<PropertyKey, never>
        Returns: {
          city: string
          display_name: string
          user_id: string
        }[]
      }
      prepare_service_booking: {
        Args: {
          _address_complement: string
          _booking_id: string
          _city: string
          _email: string
          _extra_room_count: number
          _full_name: string
          _neighborhood: string
          _phone: string
          _postal_code: string
          _property_type: string
          _state: string
          _street: string
          _street_number: string
          _urgent_delivery: boolean
        }
        Returns: {
          add_extra_room: boolean
          address_complement: string | null
          appointment_slot_id: string | null
          checkout_session_id: string | null
          city: string | null
          client_id: string
          created_at: string
          email: string | null
          extra_room_count: number
          extra_room_price_cents: number | null
          full_name: string | null
          id: string
          neighborhood: string | null
          oversize_fee_cents: number
          paid_at: string | null
          payment_reference: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          phone: string | null
          plan_id: string
          plan_option_id: string
          postal_code: string | null
          professional_id: string | null
          property_type: string | null
          room_count: number
          rooms: NonNullable<Json>
          state: string | null
          status: Database["public"]["Enums"]["booking_status"]
          street: string | null
          street_number: string | null
          subtotal_cents: number | null
          total_cents: number | null
          updated_at: string
          urgent_delivery: boolean
          urgent_fee_cents: number
        }
        SetofOptions: {
          from: "*"
          to: "service_bookings"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      prepare_service_booking_rooms: {
        Args: {
          _address_complement: string
          _booking_id: string
          _city: string
          _email: string
          _extra_room_count: number
          _full_name: string
          _neighborhood: string
          _phone: string
          _postal_code: string
          _property_type: string
          _rooms: Json
          _state: string
          _street: string
          _street_number: string
          _urgent_delivery: boolean
        }
        Returns: {
          add_extra_room: boolean
          address_complement: string | null
          appointment_slot_id: string | null
          checkout_session_id: string | null
          city: string | null
          client_id: string
          created_at: string
          email: string | null
          extra_room_count: number
          extra_room_price_cents: number | null
          full_name: string | null
          id: string
          neighborhood: string | null
          oversize_fee_cents: number
          paid_at: string | null
          payment_reference: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          phone: string | null
          plan_id: string
          plan_option_id: string
          postal_code: string | null
          professional_id: string | null
          property_type: string | null
          room_count: number
          rooms: NonNullable<Json>
          state: string | null
          status: Database["public"]["Enums"]["booking_status"]
          street: string | null
          street_number: string | null
          subtotal_cents: number | null
          total_cents: number | null
          updated_at: string
          urgent_delivery: boolean
          urgent_fee_cents: number
        }
        SetofOptions: {
          from: "*"
          to: "service_bookings"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      reserve_service_booking: {
        Args: {
          _address_complement: string
          _booking_id: string
          _city: string
          _email: string
          _extra_room_count: number
          _full_name: string
          _neighborhood: string
          _phone: string
          _postal_code: string
          _property_type: string
          _slot_id: string
          _state: string
          _street: string
          _street_number: string
          _urgent_delivery: boolean
        }
        Returns: {
          add_extra_room: boolean
          address_complement: string | null
          appointment_slot_id: string | null
          checkout_session_id: string | null
          city: string | null
          client_id: string
          created_at: string
          email: string | null
          extra_room_count: number
          extra_room_price_cents: number | null
          full_name: string | null
          id: string
          neighborhood: string | null
          oversize_fee_cents: number
          paid_at: string | null
          payment_reference: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          phone: string | null
          plan_id: string
          plan_option_id: string
          postal_code: string | null
          professional_id: string | null
          property_type: string | null
          room_count: number
          rooms: NonNullable<Json>
          state: string | null
          status: Database["public"]["Enums"]["booking_status"]
          street: string | null
          street_number: string | null
          subtotal_cents: number | null
          total_cents: number | null
          updated_at: string
          urgent_delivery: boolean
          urgent_fee_cents: number
        }
        SetofOptions: {
          from: "*"
          to: "service_bookings"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      review_partner_application: {
        Args: { _approve: boolean; _id: string; _note?: string }
        Returns: undefined
      }
      review_product_submission: {
        Args: {
          _approve: boolean
          _eco_index?: number
          _id: string
          _note?: string
        }
        Returns: undefined
      }
      schedule_construction_meeting: {
        Args: { _inquiry_id: string; _slot_id: string }
        Returns: undefined
      }
      schedule_paid_booking: {
        Args: { _booking_id: string; _slot_id: string }
        Returns: {
          add_extra_room: boolean
          address_complement: string | null
          appointment_slot_id: string | null
          checkout_session_id: string | null
          city: string | null
          client_id: string
          created_at: string
          email: string | null
          extra_room_count: number
          extra_room_price_cents: number | null
          full_name: string | null
          id: string
          neighborhood: string | null
          oversize_fee_cents: number
          paid_at: string | null
          payment_reference: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          phone: string | null
          plan_id: string
          plan_option_id: string
          postal_code: string | null
          professional_id: string | null
          property_type: string | null
          room_count: number
          rooms: NonNullable<Json>
          state: string | null
          status: Database["public"]["Enums"]["booking_status"]
          street: string | null
          street_number: string | null
          subtotal_cents: number | null
          total_cents: number | null
          updated_at: string
          urgent_delivery: boolean
          urgent_fee_cents: number
        }
        SetofOptions: {
          from: "*"
          to: "service_bookings"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      set_project_status: {
        Args: {
          _note?: string
          _project_id: string
          _status: Database["public"]["Enums"]["project_status"]
        }
        Returns: undefined
      }
      submit_briefing: {
        Args: {
          _aesthetic_profile: string
          _briefing_id: string
          _consents: Json
          _project_dna: Json
        }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "client" | "professional" | "creator" | "partner"
      booking_status:
        | "draft"
        | "awaiting_payment"
        | "payment_processing"
        | "confirmed"
        | "cancelled"
      construction_inquiry_status:
        | "submitted"
        | "meeting_scheduled"
        | "contacted"
        | "converted"
        | "closed"
      construction_scope: "project_only" | "project_build_followup"
      conversion_status: "pending" | "approved" | "paid" | "cancelled"
      partner_kind: "supplier" | "affiliate" | "professional"
      payment_status: "not_started" | "pending" | "paid" | "failed" | "refunded"
      project_status:
        | "PAYMENT_CONFIRMED"
        | "BRIEFING_PENDING"
        | "BRIEFING_COMPLETED"
        | "BRIEFING_VALIDATED"
        | "MEETING_1"
        | "DEVELOPMENT"
        | "PRESENTATION"
        | "ADJUSTMENTS"
        | "APPROVAL"
        | "FINAL_DELIVERY"
        | "CERTIFICATION_REVIEW"
        | "CERTIFIED"
        | "COMPLETED"
      review_status: "pending" | "approved" | "rejected"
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
      app_role: ["admin", "client", "professional", "creator", "partner"],
      booking_status: [
        "draft",
        "awaiting_payment",
        "payment_processing",
        "confirmed",
        "cancelled",
      ],
      construction_inquiry_status: [
        "submitted",
        "meeting_scheduled",
        "contacted",
        "converted",
        "closed",
      ],
      construction_scope: ["project_only", "project_build_followup"],
      conversion_status: ["pending", "approved", "paid", "cancelled"],
      partner_kind: ["supplier", "affiliate", "professional"],
      payment_status: ["not_started", "pending", "paid", "failed", "refunded"],
      project_status: [
        "PAYMENT_CONFIRMED",
        "BRIEFING_PENDING",
        "BRIEFING_COMPLETED",
        "BRIEFING_VALIDATED",
        "MEETING_1",
        "DEVELOPMENT",
        "PRESENTATION",
        "ADJUSTMENTS",
        "APPROVAL",
        "FINAL_DELIVERY",
        "CERTIFICATION_REVIEW",
        "CERTIFIED",
        "COMPLETED",
      ],
      review_status: ["pending", "approved", "rejected"],
    },
  },
} as const
