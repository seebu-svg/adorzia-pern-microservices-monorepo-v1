-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('pending', 'published', 'failed');

-- CreateEnum
CREATE TYPE "EditorialFeatureState" AS ENUM ('draft', 'published', 'unpublished');

-- CreateEnum
CREATE TYPE "AwardGrantStatus" AS ENUM ('granted', 'revoked');

-- CreateEnum
CREATE TYPE "PlacementStatus" AS ENUM ('selected', 'revoked');

-- CreateTable
CREATE TABLE "editorial_features" (
    "id" UUID NOT NULL,
    "publication_id" TEXT NOT NULL,
    "profile_id" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "state" "EditorialFeatureState" NOT NULL DEFAULT 'draft',
    "scheduled_for" TIMESTAMPTZ(6),
    "published_at" TIMESTAMPTZ(6),
    "unpublished_at" TIMESTAMPTZ(6),
    "created_by_subject" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "editorial_features_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "awards" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "issuer" TEXT NOT NULL DEFAULT 'Adorzia Spotlight',
    "category" TEXT,
    "description" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_by_subject" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "awards_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "award_grants" (
    "id" UUID NOT NULL,
    "award_id" UUID NOT NULL,
    "profile_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "issuer" TEXT,
    "note" TEXT,
    "status" "AwardGrantStatus" NOT NULL DEFAULT 'granted',
    "granted_by_subject" TEXT NOT NULL,
    "granted_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "revoked_at" TIMESTAMPTZ(6),
    "revoked_by_subject" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "award_grants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "spotlight_placements" (
    "id" UUID NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'designer_of_month',
    "profile_id" TEXT NOT NULL,
    "month" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "citation" TEXT NOT NULL,
    "status" "PlacementStatus" NOT NULL DEFAULT 'selected',
    "selected_by_subject" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "spotlight_placements_pkey" PRIMARY KEY ("id")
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
CREATE UNIQUE INDEX "editorial_features_publication_id_key" ON "editorial_features"("publication_id");

-- CreateIndex
CREATE INDEX "editorial_features_state_scheduled_for_idx" ON "editorial_features"("state", "scheduled_for");

-- CreateIndex
CREATE INDEX "award_grants_award_id_idx" ON "award_grants"("award_id");

-- CreateIndex
CREATE INDEX "award_grants_profile_id_idx" ON "award_grants"("profile_id");

-- CreateIndex
CREATE INDEX "spotlight_placements_profile_id_idx" ON "spotlight_placements"("profile_id");

-- CreateIndex
CREATE UNIQUE INDEX "spotlight_placements_kind_month_year_key" ON "spotlight_placements"("kind", "month", "year");

-- CreateIndex
CREATE INDEX "outbox_events_status_next_attempt_at_idx" ON "outbox_events"("status", "next_attempt_at");

-- AddForeignKey
ALTER TABLE "award_grants" ADD CONSTRAINT "award_grants_award_id_fkey" FOREIGN KEY ("award_id") REFERENCES "awards"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

