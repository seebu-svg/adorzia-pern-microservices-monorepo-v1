-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('pending', 'published', 'failed');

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
    "result" TEXT,

    CONSTRAINT "inbox_events_pkey" PRIMARY KEY ("consumer","event_id")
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

-- CreateTable
CREATE TABLE "catalog_designers" (
    "source_id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "display_name" TEXT NOT NULL,
    "verification_status" TEXT NOT NULL,
    "city" TEXT,
    "country" TEXT,
    "avatar_url" TEXT,
    "snapshot" JSONB NOT NULL,
    "source_version" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_designers_pkey" PRIMARY KEY ("source_id")
);

-- CreateTable
CREATE TABLE "catalog_designs" (
    "source_id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "profile_id" TEXT NOT NULL,
    "designer_slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "snapshot" JSONB NOT NULL,
    "source_version" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_designs_pkey" PRIMARY KEY ("source_id")
);

-- CreateTable
CREATE TABLE "catalog_collections" (
    "source_id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "profile_id" TEXT NOT NULL,
    "designer_slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "snapshot" JSONB NOT NULL,
    "source_version" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_collections_pkey" PRIMARY KEY ("source_id")
);

-- CreateTable
CREATE TABLE "catalog_publications" (
    "source_id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "profile_id" TEXT NOT NULL,
    "designer_slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "snapshot" JSONB NOT NULL,
    "source_version" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_publications_pkey" PRIMARY KEY ("source_id")
);

-- CreateTable
CREATE TABLE "catalog_passports" (
    "source_id" TEXT NOT NULL,
    "source_ref" TEXT,
    "passport_code" TEXT NOT NULL,
    "verify_slug" TEXT,
    "scope" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "profile_id" TEXT,
    "designer_slug" TEXT,
    "snapshot" JSONB NOT NULL,
    "source_version" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_passports_pkey" PRIMARY KEY ("source_id")
);

-- CreateTable
CREATE TABLE "catalog_credits" (
    "source_id" TEXT NOT NULL,
    "credit_code" TEXT NOT NULL,
    "profile_id" TEXT NOT NULL,
    "designer_slug" TEXT NOT NULL,
    "brand_name" TEXT,
    "title" TEXT NOT NULL,
    "snapshot" JSONB NOT NULL,
    "source_version" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_credits_pkey" PRIMARY KEY ("source_id")
);

-- CreateTable
CREATE TABLE "catalog_ranks" (
    "source_id" TEXT NOT NULL,
    "profile_id" TEXT NOT NULL,
    "designer_slug" TEXT NOT NULL,
    "public_rank_opt_in" BOOLEAN NOT NULL DEFAULT false,
    "total_style_credits" INTEGER NOT NULL DEFAULT 0,
    "rank_title" TEXT,
    "snapshot" JSONB NOT NULL,
    "source_version" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_ranks_pkey" PRIMARY KEY ("source_id")
);

-- CreateTable
CREATE TABLE "catalog_achievements" (
    "source_id" TEXT NOT NULL,
    "profile_id" TEXT NOT NULL,
    "designer_slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "issuer" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "snapshot" JSONB NOT NULL,
    "source_version" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_achievements_pkey" PRIMARY KEY ("source_id")
);

-- CreateTable
CREATE TABLE "catalog_search_documents" (
    "id" UUID NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_id" TEXT NOT NULL,
    "slug" TEXT,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_search_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "catalog_sync_state" (
    "name" TEXT NOT NULL,
    "cursor" TEXT,
    "last_event_at" TIMESTAMPTZ(6),
    "last_full_sync_at" TIMESTAMPTZ(6),
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_sync_state_pkey" PRIMARY KEY ("name")
);

-- CreateTable
CREATE TABLE "discovery_curation" (
    "id" UUID NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_id" TEXT NOT NULL,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "trending" BOOLEAN NOT NULL DEFAULT false,
    "editorial_note" TEXT,
    "updated_by_subject" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "discovery_curation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "attribution_reports" (
    "id" UUID NOT NULL,
    "target_type" TEXT NOT NULL,
    "target_id" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "details" TEXT,
    "reporter_subject" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'submitted',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "attribution_reports_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "catalog_editorial_features" (
    "source_id" TEXT NOT NULL,
    "publication_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_editorial_features_pkey" PRIMARY KEY ("source_id")
);

-- CreateTable
CREATE TABLE "catalog_designer_of_month" (
    "source_id" TEXT NOT NULL,
    "profile_id" TEXT NOT NULL,
    "month" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "citation" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'selected',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "catalog_designer_of_month_pkey" PRIMARY KEY ("source_id")
);

-- CreateIndex
CREATE INDEX "outbox_events_status_next_attempt_at_idx" ON "outbox_events"("status", "next_attempt_at");

-- CreateIndex
CREATE UNIQUE INDEX "catalog_designers_slug_key" ON "catalog_designers"("slug");

-- CreateIndex
CREATE INDEX "catalog_designers_display_name_idx" ON "catalog_designers"("display_name");

-- CreateIndex
CREATE INDEX "catalog_designs_profile_id_idx" ON "catalog_designs"("profile_id");

-- CreateIndex
CREATE INDEX "catalog_designs_slug_idx" ON "catalog_designs"("slug");

-- CreateIndex
CREATE INDEX "catalog_collections_profile_id_idx" ON "catalog_collections"("profile_id");

-- CreateIndex
CREATE INDEX "catalog_collections_slug_idx" ON "catalog_collections"("slug");

-- CreateIndex
CREATE INDEX "catalog_publications_profile_id_idx" ON "catalog_publications"("profile_id");

-- CreateIndex
CREATE INDEX "catalog_publications_slug_idx" ON "catalog_publications"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "catalog_passports_passport_code_key" ON "catalog_passports"("passport_code");

-- CreateIndex
CREATE INDEX "catalog_passports_profile_id_idx" ON "catalog_passports"("profile_id");

-- CreateIndex
CREATE INDEX "catalog_passports_verify_slug_idx" ON "catalog_passports"("verify_slug");

-- CreateIndex
CREATE UNIQUE INDEX "catalog_credits_credit_code_key" ON "catalog_credits"("credit_code");

-- CreateIndex
CREATE INDEX "catalog_credits_profile_id_idx" ON "catalog_credits"("profile_id");

-- CreateIndex
CREATE UNIQUE INDEX "catalog_ranks_profile_id_key" ON "catalog_ranks"("profile_id");

-- CreateIndex
CREATE INDEX "catalog_ranks_public_rank_opt_in_total_style_credits_idx" ON "catalog_ranks"("public_rank_opt_in", "total_style_credits");

-- CreateIndex
CREATE INDEX "catalog_achievements_profile_id_idx" ON "catalog_achievements"("profile_id");

-- CreateIndex
CREATE INDEX "catalog_search_documents_entity_type_idx" ON "catalog_search_documents"("entity_type");

-- CreateIndex
CREATE UNIQUE INDEX "catalog_search_documents_entity_type_entity_id_key" ON "catalog_search_documents"("entity_type", "entity_id");

-- CreateIndex
CREATE UNIQUE INDEX "discovery_curation_entity_type_entity_id_key" ON "discovery_curation"("entity_type", "entity_id");

-- CreateIndex
CREATE INDEX "attribution_reports_target_type_target_id_idx" ON "attribution_reports"("target_type", "target_id");

-- CreateIndex
CREATE INDEX "catalog_editorial_features_publication_id_idx" ON "catalog_editorial_features"("publication_id");

-- CreateIndex
CREATE INDEX "catalog_editorial_features_state_idx" ON "catalog_editorial_features"("state");

-- CreateIndex
CREATE INDEX "catalog_designer_of_month_profile_id_idx" ON "catalog_designer_of_month"("profile_id");

-- CreateIndex
CREATE UNIQUE INDEX "catalog_designer_of_month_month_year_key" ON "catalog_designer_of_month"("month", "year");

