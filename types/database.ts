export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'admin' | 'editor' | 'user' | 'student'
          status: 'pending' | 'approved' | null
          school_name: string | null
          class_name: string | null
          roll_number: string | null
          is_student: boolean | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: Partial<Database['public']['Tables']['profiles']['Row']> & { id: string; email: string }
        Update: Partial<Database['public']['Tables']['profiles']['Row']>
        Relationships: []
      }
      issues: {
        Row: {
          id: string
          title: string
          slug: string
          description: string | null
          cover_image_url: string | null
          issue_number: number | null
          is_published: boolean | null
          published_at: string | null
          created_by: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: Partial<Database['public']['Tables']['issues']['Row']> & { title: string; slug: string }
        Update: Partial<Database['public']['Tables']['issues']['Row']>
        Relationships: []
      }
      articles: {
        Row: {
          id: string
          issue_id: string | null
          title: string
          slug: string
          excerpt: string | null
          content: Json | null
          cover_image_url: string | null
          author_name: string
          author_id: string | null
          school_name: string | null
          student_class: string | null
          author_image_url: string | null
          is_published: boolean | null
          is_featured: boolean | null
          read_time_minutes: number | null
          sort_order: number | null
          published_at: string | null
          created_by: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: Partial<Database['public']['Tables']['articles']['Row']> & { title: string; slug: string }
        Update: Partial<Database['public']['Tables']['articles']['Row']>
        Relationships: []
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          color: string | null
          created_at: string | null
        }
        Insert: Partial<Database['public']['Tables']['categories']['Row']> & { name: string; slug: string }
        Update: Partial<Database['public']['Tables']['categories']['Row']>
        Relationships: []
      }
      article_categories: {
        Row: { article_id: string; category_id: string }
        Insert: { article_id: string; category_id: string }
        Update: Partial<{ article_id: string; category_id: string }>
        Relationships: []
      }
      article_scores: {
        Row: {
          id: string
          article_id: string
          quality_score: number | null
          creativity_score: number | null
          language_score: number | null
          final_score: number | null
          notes: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: Partial<Database['public']['Tables']['article_scores']['Row']> & { article_id: string }
        Update: Partial<Database['public']['Tables']['article_scores']['Row']>
        Relationships: []
      }
      tags: {
        Row: { id: string; name: string; slug: string }
        Insert: Partial<Database['public']['Tables']['tags']['Row']> & { name: string; slug: string }
        Update: Partial<Database['public']['Tables']['tags']['Row']>
        Relationships: []
      }
      article_tags: {
        Row: { article_id: string; tag_id: string }
        Insert: { article_id: string; tag_id: string }
        Update: Partial<{ article_id: string; tag_id: string }>
        Relationships: []
      }
      media: {
        Row: {
          id: string
          bucket: string
          file_path: string
          public_url: string
          file_name: string | null
          file_size: number | null
          mime_type: string | null
          uploaded_by: string | null
          created_at: string | null
        }
        Insert: Partial<Database['public']['Tables']['media']['Row']> & { bucket: string; file_path: string; public_url: string }
        Update: Partial<Database['public']['Tables']['media']['Row']>
        Relationships: []
      }
      settings: {
        Row: { key: string; value: string | null; updated_at: string | null }
        Insert: { key: string; value?: string | null; updated_at?: string | null }
        Update: Partial<{ key: string; value: string | null; updated_at: string | null }>
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
