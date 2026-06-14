import type { AssessmentProfile, RecommendationResult } from "@aurabio/core/types";

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type ProfileRow = {
  id: string;
  email: string;
  full_name: string | null;
  created_at: string;
  updated_at: string;
};

export type AssessmentRow = {
  id: string;
  user_id: string;
  answers: Json;
  profile: AssessmentProfile;
  completed_at: string;
  created_at: string;
};

export type RecommendationResultRow = {
  id: string;
  user_id: string;
  assessment_id: string;
  result: RecommendationResult;
  risk_level: RecommendationResult["riskLevel"];
  safety_flags: string[];
  created_at: string;
};

export type RecommendationResultWithAssessment = RecommendationResultRow & {
  assessment: AssessmentRow | null;
};

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow;
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          email?: string;
          full_name?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey";
            columns: ["id"];
            isOneToOne: true;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      assessments: {
        Row: AssessmentRow;
        Insert: {
          id?: string;
          user_id: string;
          answers: Json;
          profile: AssessmentProfile;
          completed_at?: string;
          created_at?: string;
        };
        Update: never;
        Relationships: [
          {
            foreignKeyName: "assessments_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
      recommendation_results: {
        Row: RecommendationResultRow;
        Insert: {
          id?: string;
          user_id: string;
          assessment_id: string;
          result: RecommendationResult;
          risk_level: RecommendationResult["riskLevel"];
          safety_flags: string[];
          created_at?: string;
        };
        Update: never;
        Relationships: [
          {
            foreignKeyName: "recommendation_results_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "recommendation_results_assessment_id_fkey";
            columns: ["assessment_id"];
            isOneToOne: false;
            referencedRelation: "assessments";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
