-- CreateEnum
CREATE TYPE "ProfileVisibility" AS ENUM ('private', 'unlisted', 'public');

-- CreateEnum
CREATE TYPE "VerificationStatus" AS ENUM ('unverified', 'pending', 'verified', 'suspended', 'expired');

-- CreateEnum
CREATE TYPE "MembershipRole" AS ENUM ('owner', 'manager', 'editor', 'viewer');

-- CreateEnum
CREATE TYPE "MediaStatus" AS ENUM ('uploading', 'scanning', 'ready', 'quarantined');

-- CreateEnum
CREATE TYPE "DesignDiscipline" AS ENUM ('fashion', 'textile', 'jewelry');

-- CreateEnum
CREATE TYPE "ContentVisibility" AS ENUM ('private', 'draft', 'public');

-- CreateEnum
CREATE TYPE "CollectionVisibility" AS ENUM ('private', 'public');

-- CreateEnum
CREATE TYPE "PublicationKind" AS ENUM ('lookbook', 'editorial', 'campaign', 'collection');

-- CreateEnum
CREATE TYPE "PublicationStatus" AS ENUM ('draft', 'submitted', 'in_review', 'changes_requested', 'approved', 'scheduled', 'published', 'rejected', 'withdrawn', 'unpublished', 'taken_down', 'archived');

-- CreateEnum
CREATE TYPE "GateType" AS ENUM ('editorial', 'administrative', 'brand');

-- CreateEnum
CREATE TYPE "GateState" AS ENUM ('not_requested', 'pending', 'approved', 'changes_requested', 'rejected');

-- CreateEnum
CREATE TYPE "DesignPassportStatus" AS ENUM ('draft', 'pending_verification', 'verified', 'active', 'suspended', 'revoked', 'expired');

-- CreateEnum
CREATE TYPE "CreditStatus" AS ENUM ('draft', 'submitted', 'awaiting_brand_confirmation', 'brand_confirmed', 'under_review', 'verified', 'disputed', 'rejected', 'withdrawn');

-- CreateEnum
CREATE TYPE "StyleBoxDifficulty" AS ENUM ('easy', 'medium', 'hard', 'insane');

-- CreateEnum
CREATE TYPE "StyleBoxStatus" AS ENUM ('draft', 'open', 'closing', 'closed', 'archived');

-- CreateEnum
CREATE TYPE "SubmissionStatus" AS ENUM ('draft', 'in_progress', 'submitted', 'under_review', 'evaluated', 'withdrawn');

-- CreateEnum
CREATE TYPE "Placement" AS ENUM ('winner', 'finalist', 'shortlisted', 'not_placed');

-- CreateEnum
CREATE TYPE "CreditSourceType" AS ENUM ('stylebox', 'adjustment', 'correction', 'revocation');

-- CreateEnum
CREATE TYPE "AchievementKind" AS ENUM ('rank', 'curator', 'finalist', 'spotlight', 'certification', 'credit', 'milestone');

-- CreateEnum
CREATE TYPE "AchievementIssuerType" AS ENUM ('studio', 'spotlight', 'admin', 'external');

-- CreateEnum
CREATE TYPE "AchievementVisibility" AS ENUM ('private', 'public');

-- CreateEnum
CREATE TYPE "AchievementStatus" AS ENUM ('active', 'revoked');

-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('pending', 'published', 'failed');

-- CreateTable
CREATE TABLE "designer_profiles" (
    "id" UUID NOT NULL,
    "user_subject" TEXT NOT NULL,
    "public_slug" TEXT NOT NULL,
    "display_name" TEXT NOT NULL,
    "headline" TEXT,
    "bio" JSONB,
    "quote" TEXT,
    "studio_name" TEXT,
    "city" TEXT,
    "country" TEXT,
    "specialisations" JSONB,
    "skills" JSONB,
    "education" JSONB,
    "experience" JSONB,
    "social_links" JSONB,
    "avatar_asset_id" UUID,
    "cover_asset_id" UUID,
    "availability" TEXT,
    "profile_visibility" "ProfileVisibility" NOT NULL DEFAULT 'private',
    "verification_status" "VerificationStatus" NOT NULL DEFAULT 'unverified',
    "verified_at" TIMESTAMPTZ(6),
    "next_review_at" TIMESTAMPTZ(6),
    "public_rank_opt_in" BOOLEAN NOT NULL DEFAULT false,
    "published_at" TIMESTAMPTZ(6),
    "deleted_at" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "designer_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "studio_memberships" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "user_subject" TEXT NOT NULL,
    "role" "MembershipRole" NOT NULL DEFAULT 'viewer',
    "status" TEXT NOT NULL DEFAULT 'active',
    "invited_by" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "studio_memberships_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "media_assets" (
    "id" UUID NOT NULL,
    "owner_profile_id" UUID NOT NULL,
    "s3_key" TEXT NOT NULL,
    "mime" TEXT NOT NULL,
    "bytes" INTEGER NOT NULL,
    "checksum" TEXT,
    "status" "MediaStatus" NOT NULL DEFAULT 'uploading',
    "public_variant_key" TEXT,
    "public_url" TEXT,
    "alt_text" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "media_assets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "designs" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "tagline" TEXT,
    "description" TEXT,
    "process_statement" TEXT,
    "category" TEXT,
    "discipline" "DesignDiscipline" NOT NULL DEFAULT 'fashion',
    "client" TEXT,
    "role" TEXT,
    "season" TEXT,
    "year" INTEGER,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "materials" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "visibility" "ContentVisibility" NOT NULL DEFAULT 'private',
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "archived_at" TIMESTAMPTZ(6),
    "archive_reason" TEXT,
    "content_version" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,
    "deleted_at" TIMESTAMPTZ(6),

    CONSTRAINT "designs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "design_media" (
    "id" UUID NOT NULL,
    "design_id" UUID NOT NULL,
    "media_asset_id" UUID,
    "kind" TEXT NOT NULL DEFAULT 'image',
    "caption" TEXT,
    "alt_text" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "is_cover" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "design_media_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "design_process_stages" (
    "id" UUID NOT NULL,
    "design_id" UUID NOT NULL,
    "phase" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "period" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "design_process_stages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "collections" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "season" TEXT,
    "year" INTEGER,
    "visibility" "CollectionVisibility" NOT NULL DEFAULT 'private',
    "cover_design_id" UUID,
    "published_at" TIMESTAMPTZ(6),
    "content_version" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,
    "deleted_at" TIMESTAMPTZ(6),

    CONSTRAINT "collections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "collection_designs" (
    "collection_id" UUID NOT NULL,
    "design_id" UUID NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "collection_designs_pkey" PRIMARY KEY ("collection_id","design_id")
);

-- CreateTable
CREATE TABLE "publications" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "kind" "PublicationKind" NOT NULL DEFAULT 'lookbook',
    "collection_id" UUID,
    "brand_org_id" TEXT,
    "description" TEXT,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "cover_media_id" UUID,
    "status" "PublicationStatus" NOT NULL DEFAULT 'draft',
    "current_revision" INTEGER NOT NULL DEFAULT 1,
    "submitted_at" TIMESTAMPTZ(6),
    "approved_at" TIMESTAMPTZ(6),
    "scheduled_for" TIMESTAMPTZ(6),
    "published_at" TIMESTAMPTZ(6),
    "unpublished_at" TIMESTAMPTZ(6),
    "content_version" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,
    "deleted_at" TIMESTAMPTZ(6),

    CONSTRAINT "publications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publication_revisions" (
    "id" UUID NOT NULL,
    "publication_id" UUID NOT NULL,
    "revision_no" INTEGER NOT NULL,
    "snapshot" JSONB NOT NULL,
    "created_by_subject" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "publication_revisions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publication_designs" (
    "publication_id" UUID NOT NULL,
    "design_id" UUID NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "publication_designs_pkey" PRIMARY KEY ("publication_id","design_id")
);

-- CreateTable
CREATE TABLE "publication_attributions" (
    "id" UUID NOT NULL,
    "publication_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "credit_label" TEXT,
    "public_credit" BOOLEAN NOT NULL DEFAULT false,
    "contributor_profile_id" UUID,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "publication_attributions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publication_gates" (
    "id" UUID NOT NULL,
    "publication_id" UUID NOT NULL,
    "gate" "GateType" NOT NULL,
    "required" BOOLEAN NOT NULL DEFAULT true,
    "state" "GateState" NOT NULL DEFAULT 'not_requested',
    "source_service" TEXT,
    "external_ref" TEXT,
    "decided_at" TIMESTAMPTZ(6),
    "decided_by_subject" TEXT,
    "note" TEXT,

    CONSTRAINT "publication_gates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publication_feedback" (
    "id" UUID NOT NULL,
    "publication_id" UUID NOT NULL,
    "gate" "GateType" NOT NULL,
    "reviewer_display" TEXT,
    "reviewer_role" TEXT,
    "decision" TEXT NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "publication_feedback_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publication_transitions" (
    "id" UUID NOT NULL,
    "publication_id" UUID NOT NULL,
    "from_status" "PublicationStatus",
    "to_status" "PublicationStatus" NOT NULL,
    "actor_type" TEXT NOT NULL,
    "actor_subject" TEXT,
    "reason" TEXT,
    "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "publication_transitions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "designer_passports" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "passport_code" TEXT NOT NULL,
    "status" "DesignPassportStatus" NOT NULL DEFAULT 'draft',
    "summary" TEXT,
    "issued_at" TIMESTAMPTZ(6),
    "verified_at" TIMESTAMPTZ(6),
    "next_review_at" TIMESTAMPTZ(6),
    "revoked_at" TIMESTAMPTZ(6),
    "revoke_reason" TEXT,
    "content_version" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "designer_passports_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "designer_verification_checks" (
    "id" UUID NOT NULL,
    "designer_passport_id" UUID NOT NULL,
    "check_key" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "verified_at" TIMESTAMPTZ(6),
    "expires_at" TIMESTAMPTZ(6),

    CONSTRAINT "designer_verification_checks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "design_passports" (
    "id" UUID NOT NULL,
    "passport_code" TEXT NOT NULL,
    "design_id" UUID NOT NULL,
    "publication_id" UUID,
    "collection_id" UUID,
    "profile_id" UUID NOT NULL,
    "edition" TEXT,
    "status" "DesignPassportStatus" NOT NULL DEFAULT 'draft',
    "issued_at" TIMESTAMPTZ(6),
    "verified_at" TIMESTAMPTZ(6),
    "next_review_at" TIMESTAMPTZ(6),
    "revoked_at" TIMESTAMPTZ(6),
    "revoke_reason" TEXT,
    "verify_slug" TEXT NOT NULL,
    "qr_payload" TEXT,
    "content_version" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "design_passports_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "passport_attestations" (
    "id" UUID NOT NULL,
    "passport_id" UUID NOT NULL,
    "payload_version" INTEGER NOT NULL,
    "payload_hash" TEXT NOT NULL,
    "signature" TEXT NOT NULL,
    "key_id" TEXT NOT NULL,
    "algorithm" TEXT NOT NULL,
    "issued_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "passport_attestations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "passport_contributors" (
    "id" UUID NOT NULL,
    "passport_id" UUID NOT NULL,
    "profile_id" UUID,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "craft" TEXT,
    "public_credit" BOOLEAN NOT NULL DEFAULT true,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "passport_contributors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "passport_materials" (
    "id" UUID NOT NULL,
    "passport_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT,
    "note" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "passport_materials_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "passport_techniques" (
    "id" UUID NOT NULL,
    "passport_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "hours" INTEGER,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "passport_techniques_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "passport_verification_checks" (
    "id" UUID NOT NULL,
    "passport_id" UUID NOT NULL,
    "check_key" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "verified_at" TIMESTAMPTZ(6),
    "verified_by" TEXT,

    CONSTRAINT "passport_verification_checks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "passport_events" (
    "id" UUID NOT NULL,
    "passport_id" UUID NOT NULL,
    "event_type" TEXT NOT NULL,
    "stage" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "effective_at" TIMESTAMPTZ(6),
    "public" BOOLEAN NOT NULL DEFAULT true,
    "recorded_by" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "passport_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "creative_credits" (
    "id" UUID NOT NULL,
    "credit_code" TEXT NOT NULL,
    "profile_id" UUID NOT NULL,
    "brand_id" TEXT,
    "brand_name" TEXT,
    "title" TEXT NOT NULL,
    "category" TEXT,
    "roles" JSONB,
    "summary" TEXT,
    "contribution" TEXT,
    "responsibilities" JSONB,
    "collaborators" JSONB,
    "season" TEXT,
    "year" INTEGER,
    "release_date" TIMESTAMPTZ(6),
    "issuing_organization" TEXT,
    "design_id" UUID,
    "publication_id" UUID,
    "collection_id" UUID,
    "passport_id" UUID,
    "status" "CreditStatus" NOT NULL DEFAULT 'draft',
    "submitted_at" TIMESTAMPTZ(6),
    "brand_confirmed_at" TIMESTAMPTZ(6),
    "verified_at" TIMESTAMPTZ(6),
    "dispute_reason" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "creative_credits_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "credit_events" (
    "id" UUID NOT NULL,
    "credit_id" UUID NOT NULL,
    "from_status" "CreditStatus",
    "to_status" "CreditStatus" NOT NULL,
    "actor_type" TEXT NOT NULL,
    "actor_subject" TEXT,
    "note" TEXT,
    "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "credit_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "styleboxes" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT,
    "difficulty" "StyleBoxDifficulty" NOT NULL DEFAULT 'easy',
    "brief" TEXT NOT NULL,
    "reference_material" JSONB,
    "evaluation_criteria" JSONB,
    "passing_score" INTEGER NOT NULL DEFAULT 70,
    "credits_awarded" INTEGER NOT NULL DEFAULT 100,
    "status" "StyleBoxStatus" NOT NULL DEFAULT 'draft',
    "opens_at" TIMESTAMPTZ(6),
    "closes_at" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "styleboxes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stylebox_submissions" (
    "id" UUID NOT NULL,
    "stylebox_id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "title" TEXT,
    "status" "SubmissionStatus" NOT NULL DEFAULT 'draft',
    "attempt_no" INTEGER NOT NULL DEFAULT 1,
    "content" JSONB,
    "submitted_at" TIMESTAMPTZ(6),
    "evaluated_at" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "stylebox_submissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stylebox_results" (
    "id" UUID NOT NULL,
    "submission_id" UUID NOT NULL,
    "stylebox_id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "passed" BOOLEAN NOT NULL,
    "placement" "Placement" NOT NULL DEFAULT 'not_placed',
    "credits_awarded" INTEGER NOT NULL DEFAULT 0,
    "reviewer_subject" TEXT,
    "feedback" TEXT,
    "evaluated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "stylebox_results_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "style_credit_ledger" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "delta" INTEGER NOT NULL,
    "source_type" "CreditSourceType" NOT NULL,
    "source_id" TEXT NOT NULL,
    "reason" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "style_credit_ledger_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rank_definitions" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "ordinal" INTEGER NOT NULL,
    "min_style_credits" INTEGER NOT NULL,
    "qualification" JSONB,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "effective_from" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "rank_definitions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "designer_rank_state" (
    "profile_id" UUID NOT NULL,
    "rank_id" UUID,
    "total_style_credits" INTEGER NOT NULL DEFAULT 0,
    "approved_styleboxes" INTEGER NOT NULL DEFAULT 0,
    "hard_or_insane_completions" INTEGER NOT NULL DEFAULT 0,
    "insane_completions" INTEGER NOT NULL DEFAULT 0,
    "approved_counts" JSONB,
    "failed_attempts" INTEGER NOT NULL DEFAULT 0,
    "achieved_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "computed_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "version" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "designer_rank_state_pkey" PRIMARY KEY ("profile_id")
);

-- CreateTable
CREATE TABLE "rank_history" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "rank_id" UUID NOT NULL,
    "achieved_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "trigger_result_id" UUID,

    CONSTRAINT "rank_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "achievement_definitions" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "kind" "AchievementKind" NOT NULL,
    "issuer_type" "AchievementIssuerType" NOT NULL DEFAULT 'studio',
    "criteria" JSONB,
    "public_by_default" BOOLEAN NOT NULL DEFAULT false,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "achievement_definitions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "designer_achievements" (
    "id" UUID NOT NULL,
    "profile_id" UUID NOT NULL,
    "definition_id" UUID,
    "title" TEXT NOT NULL,
    "issuer" TEXT NOT NULL,
    "kind" "AchievementKind" NOT NULL,
    "detail" TEXT,
    "awarded_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "visibility" "AchievementVisibility" NOT NULL DEFAULT 'private',
    "status" "AchievementStatus" NOT NULL DEFAULT 'active',
    "source_service" TEXT NOT NULL,
    "source_event_id" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "designer_achievements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "outbox_events" (
    "id" UUID NOT NULL,
    "aggregate_type" TEXT NOT NULL,
    "aggregate_id" TEXT NOT NULL,
    "aggregate_version" INTEGER NOT NULL DEFAULT 1,
    "event_type" TEXT NOT NULL,
    "event_version" INTEGER NOT NULL DEFAULT 1,
    "payload" JSONB NOT NULL,
    "correlation_id" TEXT NOT NULL,
    "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "OutboxStatus" NOT NULL DEFAULT 'pending',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "next_attempt_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "published_at" TIMESTAMPTZ(6),

    CONSTRAINT "outbox_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "inbox_events" (
    "consumer" TEXT NOT NULL,
    "event_id" TEXT NOT NULL,
    "processed_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "result" JSONB,

    CONSTRAINT "inbox_events_pkey" PRIMARY KEY ("consumer","event_id")
);

-- CreateTable
CREATE TABLE "catalog_changes" (
    "id" UUID NOT NULL,
    "seq" SERIAL NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_id" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "source_version" INTEGER NOT NULL,
    "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "catalog_changes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "idempotency_records" (
    "idempotency_key" TEXT NOT NULL,
    "scope" TEXT NOT NULL,
    "request_hash" TEXT NOT NULL,
    "status_code" INTEGER NOT NULL,
    "response" JSONB NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "idempotency_records_pkey" PRIMARY KEY ("idempotency_key","scope")
);

-- CreateIndex
CREATE UNIQUE INDEX "designer_profiles_user_subject_key" ON "designer_profiles"("user_subject");

-- CreateIndex
CREATE UNIQUE INDEX "designer_profiles_public_slug_key" ON "designer_profiles"("public_slug");

-- CreateIndex
CREATE UNIQUE INDEX "studio_memberships_profile_id_user_subject_key" ON "studio_memberships"("profile_id", "user_subject");

-- CreateIndex
CREATE UNIQUE INDEX "media_assets_s3_key_key" ON "media_assets"("s3_key");

-- CreateIndex
CREATE INDEX "designs_profile_id_visibility_idx" ON "designs"("profile_id", "visibility");

-- CreateIndex
CREATE UNIQUE INDEX "designs_profile_id_slug_key" ON "designs"("profile_id", "slug");

-- CreateIndex
CREATE INDEX "design_media_design_id_idx" ON "design_media"("design_id");

-- CreateIndex
CREATE INDEX "design_process_stages_design_id_idx" ON "design_process_stages"("design_id");

-- CreateIndex
CREATE UNIQUE INDEX "collections_profile_id_slug_key" ON "collections"("profile_id", "slug");

-- CreateIndex
CREATE INDEX "publications_status_scheduled_for_idx" ON "publications"("status", "scheduled_for");

-- CreateIndex
CREATE UNIQUE INDEX "publications_profile_id_slug_key" ON "publications"("profile_id", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "publication_revisions_publication_id_revision_no_key" ON "publication_revisions"("publication_id", "revision_no");

-- CreateIndex
CREATE INDEX "publication_attributions_publication_id_idx" ON "publication_attributions"("publication_id");

-- CreateIndex
CREATE UNIQUE INDEX "publication_gates_publication_id_gate_key" ON "publication_gates"("publication_id", "gate");

-- CreateIndex
CREATE INDEX "publication_feedback_publication_id_idx" ON "publication_feedback"("publication_id");

-- CreateIndex
CREATE INDEX "publication_transitions_publication_id_idx" ON "publication_transitions"("publication_id");

-- CreateIndex
CREATE UNIQUE INDEX "designer_passports_profile_id_key" ON "designer_passports"("profile_id");

-- CreateIndex
CREATE UNIQUE INDEX "designer_passports_passport_code_key" ON "designer_passports"("passport_code");

-- CreateIndex
CREATE UNIQUE INDEX "designer_verification_checks_designer_passport_id_check_key_key" ON "designer_verification_checks"("designer_passport_id", "check_key");

-- CreateIndex
CREATE UNIQUE INDEX "design_passports_passport_code_key" ON "design_passports"("passport_code");

-- CreateIndex
CREATE UNIQUE INDEX "design_passports_verify_slug_key" ON "design_passports"("verify_slug");

-- CreateIndex
CREATE INDEX "design_passports_profile_id_idx" ON "design_passports"("profile_id");

-- CreateIndex
CREATE UNIQUE INDEX "passport_attestations_passport_id_payload_version_key" ON "passport_attestations"("passport_id", "payload_version");

-- CreateIndex
CREATE INDEX "passport_contributors_passport_id_idx" ON "passport_contributors"("passport_id");

-- CreateIndex
CREATE INDEX "passport_materials_passport_id_idx" ON "passport_materials"("passport_id");

-- CreateIndex
CREATE INDEX "passport_techniques_passport_id_idx" ON "passport_techniques"("passport_id");

-- CreateIndex
CREATE UNIQUE INDEX "passport_verification_checks_passport_id_check_key_key" ON "passport_verification_checks"("passport_id", "check_key");

-- CreateIndex
CREATE INDEX "passport_events_passport_id_idx" ON "passport_events"("passport_id");

-- CreateIndex
CREATE UNIQUE INDEX "creative_credits_credit_code_key" ON "creative_credits"("credit_code");

-- CreateIndex
CREATE INDEX "creative_credits_profile_id_status_idx" ON "creative_credits"("profile_id", "status");

-- CreateIndex
CREATE INDEX "credit_events_credit_id_idx" ON "credit_events"("credit_id");

-- CreateIndex
CREATE UNIQUE INDEX "styleboxes_slug_key" ON "styleboxes"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "stylebox_submissions_stylebox_id_profile_id_attempt_no_key" ON "stylebox_submissions"("stylebox_id", "profile_id", "attempt_no");

-- CreateIndex
CREATE UNIQUE INDEX "stylebox_results_submission_id_key" ON "stylebox_results"("submission_id");

-- CreateIndex
CREATE INDEX "stylebox_results_stylebox_id_idx" ON "stylebox_results"("stylebox_id");

-- CreateIndex
CREATE INDEX "style_credit_ledger_profile_id_idx" ON "style_credit_ledger"("profile_id");

-- CreateIndex
CREATE UNIQUE INDEX "style_credit_ledger_source_type_source_id_key" ON "style_credit_ledger"("source_type", "source_id");

-- CreateIndex
CREATE UNIQUE INDEX "rank_definitions_ordinal_key" ON "rank_definitions"("ordinal");

-- CreateIndex
CREATE INDEX "rank_history_profile_id_idx" ON "rank_history"("profile_id");

-- CreateIndex
CREATE UNIQUE INDEX "achievement_definitions_code_key" ON "achievement_definitions"("code");

-- CreateIndex
CREATE INDEX "designer_achievements_profile_id_status_visibility_idx" ON "designer_achievements"("profile_id", "status", "visibility");

-- CreateIndex
CREATE UNIQUE INDEX "designer_achievements_source_service_source_event_id_key" ON "designer_achievements"("source_service", "source_event_id");

-- CreateIndex
CREATE INDEX "outbox_events_status_next_attempt_at_idx" ON "outbox_events"("status", "next_attempt_at");

-- CreateIndex
CREATE UNIQUE INDEX "catalog_changes_seq_key" ON "catalog_changes"("seq");

-- CreateIndex
CREATE INDEX "catalog_changes_seq_idx" ON "catalog_changes"("seq");

-- AddForeignKey
ALTER TABLE "studio_memberships" ADD CONSTRAINT "studio_memberships_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "media_assets" ADD CONSTRAINT "media_assets_owner_profile_id_fkey" FOREIGN KEY ("owner_profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "designs" ADD CONSTRAINT "designs_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "design_media" ADD CONSTRAINT "design_media_design_id_fkey" FOREIGN KEY ("design_id") REFERENCES "designs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "design_media" ADD CONSTRAINT "design_media_media_asset_id_fkey" FOREIGN KEY ("media_asset_id") REFERENCES "media_assets"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "design_process_stages" ADD CONSTRAINT "design_process_stages_design_id_fkey" FOREIGN KEY ("design_id") REFERENCES "designs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collections" ADD CONSTRAINT "collections_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_designs" ADD CONSTRAINT "collection_designs_collection_id_fkey" FOREIGN KEY ("collection_id") REFERENCES "collections"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_designs" ADD CONSTRAINT "collection_designs_design_id_fkey" FOREIGN KEY ("design_id") REFERENCES "designs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publications" ADD CONSTRAINT "publications_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publications" ADD CONSTRAINT "publications_collection_id_fkey" FOREIGN KEY ("collection_id") REFERENCES "collections"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publication_revisions" ADD CONSTRAINT "publication_revisions_publication_id_fkey" FOREIGN KEY ("publication_id") REFERENCES "publications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publication_designs" ADD CONSTRAINT "publication_designs_publication_id_fkey" FOREIGN KEY ("publication_id") REFERENCES "publications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publication_designs" ADD CONSTRAINT "publication_designs_design_id_fkey" FOREIGN KEY ("design_id") REFERENCES "designs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publication_attributions" ADD CONSTRAINT "publication_attributions_publication_id_fkey" FOREIGN KEY ("publication_id") REFERENCES "publications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publication_gates" ADD CONSTRAINT "publication_gates_publication_id_fkey" FOREIGN KEY ("publication_id") REFERENCES "publications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publication_feedback" ADD CONSTRAINT "publication_feedback_publication_id_fkey" FOREIGN KEY ("publication_id") REFERENCES "publications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publication_transitions" ADD CONSTRAINT "publication_transitions_publication_id_fkey" FOREIGN KEY ("publication_id") REFERENCES "publications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "designer_passports" ADD CONSTRAINT "designer_passports_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "designer_verification_checks" ADD CONSTRAINT "designer_verification_checks_designer_passport_id_fkey" FOREIGN KEY ("designer_passport_id") REFERENCES "designer_passports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "design_passports" ADD CONSTRAINT "design_passports_design_id_fkey" FOREIGN KEY ("design_id") REFERENCES "designs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "design_passports" ADD CONSTRAINT "design_passports_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "passport_attestations" ADD CONSTRAINT "passport_attestations_passport_id_fkey" FOREIGN KEY ("passport_id") REFERENCES "design_passports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "passport_contributors" ADD CONSTRAINT "passport_contributors_passport_id_fkey" FOREIGN KEY ("passport_id") REFERENCES "design_passports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "passport_materials" ADD CONSTRAINT "passport_materials_passport_id_fkey" FOREIGN KEY ("passport_id") REFERENCES "design_passports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "passport_techniques" ADD CONSTRAINT "passport_techniques_passport_id_fkey" FOREIGN KEY ("passport_id") REFERENCES "design_passports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "passport_verification_checks" ADD CONSTRAINT "passport_verification_checks_passport_id_fkey" FOREIGN KEY ("passport_id") REFERENCES "design_passports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "passport_events" ADD CONSTRAINT "passport_events_passport_id_fkey" FOREIGN KEY ("passport_id") REFERENCES "design_passports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "creative_credits" ADD CONSTRAINT "creative_credits_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "credit_events" ADD CONSTRAINT "credit_events_credit_id_fkey" FOREIGN KEY ("credit_id") REFERENCES "creative_credits"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stylebox_submissions" ADD CONSTRAINT "stylebox_submissions_stylebox_id_fkey" FOREIGN KEY ("stylebox_id") REFERENCES "styleboxes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stylebox_submissions" ADD CONSTRAINT "stylebox_submissions_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stylebox_results" ADD CONSTRAINT "stylebox_results_submission_id_fkey" FOREIGN KEY ("submission_id") REFERENCES "stylebox_submissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stylebox_results" ADD CONSTRAINT "stylebox_results_stylebox_id_fkey" FOREIGN KEY ("stylebox_id") REFERENCES "styleboxes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stylebox_results" ADD CONSTRAINT "stylebox_results_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "style_credit_ledger" ADD CONSTRAINT "style_credit_ledger_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "designer_rank_state" ADD CONSTRAINT "designer_rank_state_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "designer_rank_state" ADD CONSTRAINT "designer_rank_state_rank_id_fkey" FOREIGN KEY ("rank_id") REFERENCES "rank_definitions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rank_history" ADD CONSTRAINT "rank_history_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rank_history" ADD CONSTRAINT "rank_history_rank_id_fkey" FOREIGN KEY ("rank_id") REFERENCES "rank_definitions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "designer_achievements" ADD CONSTRAINT "designer_achievements_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "designer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "designer_achievements" ADD CONSTRAINT "designer_achievements_definition_id_fkey" FOREIGN KEY ("definition_id") REFERENCES "achievement_definitions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

