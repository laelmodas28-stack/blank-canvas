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
      finance_ads_campaigns: {
        Row: {
          campaign_name: string
          campaign_type: string | null
          clicks: number
          created_at: string
          end_date: string | null
          id: string
          impressions: number
          investment: number
          orders: number
          platform: string
          product_id: string | null
          product_name: string | null
          revenue: number
          start_date: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_name: string
          campaign_type?: string | null
          clicks?: number
          created_at?: string
          end_date?: string | null
          id?: string
          impressions?: number
          investment?: number
          orders?: number
          platform?: string
          product_id?: string | null
          product_name?: string | null
          revenue?: number
          start_date?: string | null
        }
        Update: {
          campaign_name?: string
          campaign_type?: string | null
          clicks?: number
          created_at?: string
          end_date?: string | null
          id?: string
          impressions?: number
          investment?: number
          orders?: number
          platform?: string
          product_id?: string | null
          product_name?: string | null
          revenue?: number
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "finance_ads_campaigns_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "finance_products"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_fee_rules: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
          platform: string
          rules: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name: string
          platform?: string
          rules?: NonNullable<Json>
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
          platform?: string
          rules?: NonNullable<Json>
        }
        Relationships: []
      }
      finance_imports: {
        Row: {
          created_at: string
          detected_type: string | null
          file_name: string
          file_type: string | null
          id: string
          row_count: number
          summary: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detected_type?: string | null
          file_name: string
          file_type?: string | null
          id?: string
          row_count?: number
          summary?: Json | null
        }
        Update: {
          created_at?: string
          detected_type?: string | null
          file_name?: string
          file_type?: string | null
          id?: string
          row_count?: number
          summary?: Json | null
        }
        Relationships: []
      }
      finance_products: {
        Row: {
          active: boolean
          category: string | null
          created_at: string
          id: string
          manufacturing_cost: number
          name: string
          operational_cost: number
          packaging_cost: number
          platform: string
          sale_price: number
          sku: string | null
          supplier: string | null
          target_margin: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string | null
          created_at?: string
          id?: string
          manufacturing_cost?: number
          name: string
          operational_cost?: number
          packaging_cost?: number
          platform?: string
          sale_price?: number
          sku?: string | null
          supplier?: string | null
          target_margin?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string | null
          created_at?: string
          id?: string
          manufacturing_cost?: number
          name?: string
          operational_cost?: number
          packaging_cost?: number
          platform?: string
          sale_price?: number
          sku?: string | null
          supplier?: string | null
          target_margin?: number
          updated_at?: string
        }
        Relationships: []
      }
      finance_sales: {
        Row: {
          ads_cost: number
          commission: number
          created_at: string
          discount: number
          extra_fees: number
          gross_price: number
          id: string
          import_id: string | null
          net_profit: number
          net_revenue: number
          order_id: string | null
          platform: string
          product_cost: number
          product_id: string | null
          product_name: string
          quantity: number
          raw: Json | null
          sale_date: string
          shipping_cost: number
          sku: string | null
          source: string
          tax: number
        }
        ComputedFields: never
        Insert: {
          ads_cost?: number
          commission?: number
          created_at?: string
          discount?: number
          extra_fees?: number
          gross_price?: number
          id?: string
          import_id?: string | null
          net_profit?: number
          net_revenue?: number
          order_id?: string | null
          platform?: string
          product_cost?: number
          product_id?: string | null
          product_name: string
          quantity?: number
          raw?: Json | null
          sale_date?: string
          shipping_cost?: number
          sku?: string | null
          source?: string
          tax?: number
        }
        Update: {
          ads_cost?: number
          commission?: number
          created_at?: string
          discount?: number
          extra_fees?: number
          gross_price?: number
          id?: string
          import_id?: string | null
          net_profit?: number
          net_revenue?: number
          order_id?: string | null
          platform?: string
          product_cost?: number
          product_id?: string | null
          product_name?: string
          quantity?: number
          raw?: Json | null
          sale_date?: string
          shipping_cost?: number
          sku?: string | null
          source?: string
          tax?: number
        }
        Relationships: [
          {
            foreignKeyName: "finance_sales_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "finance_products"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_settings: {
        Row: {
          default_tax_percent: number
          id: string
          max_ads_percent: number
          min_margin: number
          min_roas: number
          monthly_profit_goal: number
          monthly_revenue_goal: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          default_tax_percent?: number
          id?: string
          max_ads_percent?: number
          min_margin?: number
          min_roas?: number
          monthly_profit_goal?: number
          monthly_revenue_goal?: number
          updated_at?: string
        }
        Update: {
          default_tax_percent?: number
          id?: string
          max_ads_percent?: number
          min_margin?: number
          min_roas?: number
          monthly_profit_goal?: number
          monthly_revenue_goal?: number
          updated_at?: string
        }
        Relationships: []
      }
      intelligent_listings: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          id: string
          image_count: number
          marketplace: string
          product_id: string
          rule_snapshot: NonNullable<Json>
          status: string
          studio: string
          updated_at: string
          user_id: string
          variation_id: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          image_count?: number
          marketplace: string
          product_id: string
          rule_snapshot?: NonNullable<Json>
          status?: string
          studio?: string
          updated_at?: string
          user_id?: string
          variation_id: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          image_count?: number
          marketplace?: string
          product_id?: string
          rule_snapshot?: NonNullable<Json>
          status?: string
          studio?: string
          updated_at?: string
          user_id?: string
          variation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "intelligent_listings_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "listing_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intelligent_listings_variation_id_fkey"
            columns: ["variation_id"]
            isOneToOne: false
            referencedRelation: "listing_variations"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_generated_images: {
        Row: {
          approved: boolean
          created_at: string
          id: string
          listing_id: string
          path: string
          position: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          created_at?: string
          id?: string
          listing_id: string
          path: string
          position: number
          updated_at?: string
          user_id: string
        }
        Update: {
          approved?: boolean
          created_at?: string
          id?: string
          listing_id?: string
          path?: string
          position?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_generated_images_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "intelligent_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_generation_jobs: {
        Row: {
          created_at: string
          id: string
          lease_until: string | null
          listing_id: string
          operation: string
          output: Json | null
          pause_reason: string | null
          position: number
          revision: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lease_until?: string | null
          listing_id: string
          operation: string
          output?: Json | null
          pause_reason?: string | null
          position?: number
          revision: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          lease_until?: string | null
          listing_id?: string
          operation?: string
          output?: Json | null
          pause_reason?: string | null
          position?: number
          revision?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_generation_jobs_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "intelligent_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_marketplace_rules: {
        Row: {
          created_at: string
          description_limit: number
          id: string
          marketplace: string
          rules: string
          source: string
          title_limit: number
          updated_at: string
          user_id: string
          verified_at: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description_limit: number
          id?: string
          marketplace: string
          rules?: string
          source?: string
          title_limit: number
          updated_at?: string
          user_id?: string
          verified_at?: string | null
          version?: number
        }
        Update: {
          created_at?: string
          description_limit?: number
          id?: string
          marketplace?: string
          rules?: string
          source?: string
          title_limit?: number
          updated_at?: string
          user_id?: string
          verified_at?: string | null
          version?: number
        }
        Relationships: []
      }
      listing_products: {
        Row: {
          created_at: string
          facts: NonNullable<Json>
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          facts?: NonNullable<Json>
          id?: string
          name: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          facts?: NonNullable<Json>
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      listing_profiles: {
        Row: {
          created_at: string
          display_name: string
          id: string
          store_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string
          id: string
          store_name?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          store_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      listing_variations: {
        Row: {
          created_at: string
          id: string
          label: string
          product_id: string
          reference_paths: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label?: string
          product_id: string
          reference_paths?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          product_id?: string
          reference_paths?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_variations_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "listing_products"
            referencedColumns: ["id"]
          },
        ]
      }
      listing_workspaces: {
        Row: {
          created_at: string
          id: string
          secret_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          secret_hash: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          secret_hash?: string
          updated_at?: string
        }
        Relationships: []
      }
      produtos_analisados: {
        Row: {
          avaliacao_media: number | null
          avaliacoes: number
          categoria: string | null
          data_coleta: string
          estoque: number | null
          id: string
          itemid: number | null
          nome_loja: string | null
          plataforma: string
          preco: number
          score_oportunidade: number | null
          shopid: number | null
          titulo: string
          vendas: number
        }
        ComputedFields: never
        Insert: {
          avaliacao_media?: number | null
          avaliacoes?: number
          categoria?: string | null
          data_coleta?: string
          estoque?: number | null
          id?: string
          itemid?: number | null
          nome_loja?: string | null
          plataforma?: string
          preco?: number
          score_oportunidade?: number | null
          shopid?: number | null
          titulo: string
          vendas?: number
        }
        Update: {
          avaliacao_media?: number | null
          avaliacoes?: number
          categoria?: string | null
          data_coleta?: string
          estoque?: number | null
          id?: string
          itemid?: number | null
          nome_loja?: string | null
          plataforma?: string
          preco?: number
          score_oportunidade?: number | null
          shopid?: number | null
          titulo?: string
          vendas?: number
        }
        Relationships: []
      }
      shopee_analysis: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          id: string
          item_id: string | null
          shop_id: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          item_id?: string | null
          shop_id?: string | null
          url: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          item_id?: string | null
          shop_id?: string | null
          url?: string
        }
        Relationships: []
      }
      strategy_alerts: {
        Row: {
          category: string
          created_at: string
          data: Json | null
          dismissed: boolean
          id: string
          message: string
          severity: string
          title: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          data?: Json | null
          dismissed?: boolean
          id?: string
          message: string
          severity?: string
          title: string
        }
        Update: {
          category?: string
          created_at?: string
          data?: Json | null
          dismissed?: boolean
          id?: string
          message?: string
          severity?: string
          title?: string
        }
        Relationships: []
      }
      strategy_imports: {
        Row: {
          created_at: string
          detected_type: string | null
          file_name: string
          file_type: string | null
          id: string
          normalized_data: NonNullable<Json>
          row_count: number | null
          summary: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detected_type?: string | null
          file_name: string
          file_type?: string | null
          id?: string
          normalized_data?: NonNullable<Json>
          row_count?: number | null
          summary?: Json | null
        }
        Update: {
          created_at?: string
          detected_type?: string | null
          file_name?: string
          file_type?: string | null
          id?: string
          normalized_data?: NonNullable<Json>
          row_count?: number | null
          summary?: Json | null
        }
        Relationships: []
      }
      strategy_recommendations: {
        Row: {
          category: string
          confidence: number | null
          created_at: string
          estimated_improvement: string | null
          financial_impact: number | null
          id: string
          import_id: string | null
          priority: number | null
          reason: string
          risk: string | null
          suggested_action: string
          title: string
        }
        ComputedFields: never
        Insert: {
          category: string
          confidence?: number | null
          created_at?: string
          estimated_improvement?: string | null
          financial_impact?: number | null
          id?: string
          import_id?: string | null
          priority?: number | null
          reason: string
          risk?: string | null
          suggested_action: string
          title: string
        }
        Update: {
          category?: string
          confidence?: number | null
          created_at?: string
          estimated_improvement?: string | null
          financial_impact?: number | null
          id?: string
          import_id?: string | null
          priority?: number | null
          reason?: string
          risk?: string | null
          suggested_action?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "strategy_recommendations_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "strategy_imports"
            referencedColumns: ["id"]
          },
        ]
      }
      strategy_scores: {
        Row: {
          created_at: string
          dimensions: NonNullable<Json>
          explanation: string | null
          id: string
          overall_score: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dimensions?: NonNullable<Json>
          explanation?: string | null
          id?: string
          overall_score?: number
        }
        Update: {
          created_at?: string
          dimensions?: NonNullable<Json>
          explanation?: string | null
          id?: string
          overall_score?: number
        }
        Relationships: []
      }
      strategy_simulations: {
        Row: {
          ai_interpretation: string | null
          created_at: string
          id: string
          inputs: NonNullable<Json>
          results: NonNullable<Json>
          scenario: string
        }
        ComputedFields: never
        Insert: {
          ai_interpretation?: string | null
          created_at?: string
          id?: string
          inputs?: NonNullable<Json>
          results?: NonNullable<Json>
          scenario: string
        }
        Update: {
          ai_interpretation?: string | null
          created_at?: string
          id?: string
          inputs?: NonNullable<Json>
          results?: NonNullable<Json>
          scenario?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_listing_job: {
        Args: { job_id: string; owner_id: string }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
