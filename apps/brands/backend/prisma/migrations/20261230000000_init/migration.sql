-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('pending', 'published', 'failed');

-- CreateEnum
CREATE TYPE "BrandConfirmationStatus" AS ENUM ('pending', 'confirmed', 'declined');

-- CreateEnum
CREATE TYPE "BrandConfirmationDecision" AS ENUM ('confirmed', 'declined');

-- CreateEnum
CREATE TYPE "PublicationSignoffStatus" AS ENUM ('pending', 'granted', 'declined');

-- CreateEnum
CREATE TYPE "PublicationSignoffDecision" AS ENUM ('granted', 'declined');

-- CreateTable
CREATE TABLE "credit_confirmation_requests" (
    "id" UUID NOT NULL,
    "credit_id" TEXT NOT NULL,
    "credit_code" TEXT,
    "profile_id" TEXT,
    "designer_name" TEXT,
    "title" TEXT,
    "brand_org_id" TEXT NOT NULL,
    "brand_name" TEXT,
    "summary" TEXT,
    "status" "BrandConfirmationStatus" NOT NULL DEFAULT 'pending',
    "source_event_id" TEXT,
    "decided_at" TIMESTAMPTZ(6),
    "decided_by_subject" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "credit_confirmation_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "credit_confirmations" (
    "id" UUID NOT NULL,
    "request_id" UUID NOT NULL,
    "credit_id" TEXT NOT NULL,
    "brand_org_id" TEXT NOT NULL,
    "decision" "BrandConfirmationDecision" NOT NULL,
    "note" TEXT,
    "decision_ref" TEXT NOT NULL,
    "decided_by_subject" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "credit_confirmations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publication_signoff_requests" (
    "id" UUID NOT NULL,
    "publication_id" TEXT NOT NULL,
    "revision" INTEGER NOT NULL,
    "brand_org_id" TEXT NOT NULL,
    "title" TEXT,
    "slug" TEXT,
    "designerName" TEXT,
    "review_package" JSONB,
    "status" "PublicationSignoffStatus" NOT NULL DEFAULT 'pending',
    "source_event_id" TEXT,
    "decided_at" TIMESTAMPTZ(6),
    "decided_by_subject" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "publication_signoff_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publication_signoffs" (
    "id" UUID NOT NULL,
    "request_id" UUID NOT NULL,
    "publication_id" TEXT NOT NULL,
    "revision" INTEGER NOT NULL,
    "brand_org_id" TEXT NOT NULL,
    "decision" "PublicationSignoffDecision" NOT NULL,
    "note" TEXT,
    "decision_ref" TEXT NOT NULL,
    "decided_by_subject" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "publication_signoffs_pkey" PRIMARY KEY ("id")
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
CREATE UNIQUE INDEX "credit_confirmation_requests_credit_id_key" ON "credit_confirmation_requests"("credit_id");

-- CreateIndex
CREATE UNIQUE INDEX "credit_confirmation_requests_source_event_id_key" ON "credit_confirmation_requests"("source_event_id");

-- CreateIndex
CREATE INDEX "credit_confirmation_requests_brand_org_id_status_idx" ON "credit_confirmation_requests"("brand_org_id", "status");

-- CreateIndex
CREATE UNIQUE INDEX "credit_confirmations_decision_ref_key" ON "credit_confirmations"("decision_ref");

-- CreateIndex
CREATE INDEX "credit_confirmations_credit_id_idx" ON "credit_confirmations"("credit_id");

-- CreateIndex
CREATE UNIQUE INDEX "publication_signoff_requests_source_event_id_key" ON "publication_signoff_requests"("source_event_id");

-- CreateIndex
CREATE INDEX "publication_signoff_requests_brand_org_id_status_idx" ON "publication_signoff_requests"("brand_org_id", "status");

-- CreateIndex
CREATE UNIQUE INDEX "publication_signoff_requests_publication_id_revision_key" ON "publication_signoff_requests"("publication_id", "revision");

-- CreateIndex
CREATE UNIQUE INDEX "publication_signoffs_decision_ref_key" ON "publication_signoffs"("decision_ref");

-- CreateIndex
CREATE INDEX "publication_signoffs_publication_id_revision_idx" ON "publication_signoffs"("publication_id", "revision");

-- CreateIndex
CREATE INDEX "outbox_events_status_next_attempt_at_idx" ON "outbox_events"("status", "next_attempt_at");

-- AddForeignKey
ALTER TABLE "credit_confirmations" ADD CONSTRAINT "credit_confirmations_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "credit_confirmation_requests"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "publication_signoffs" ADD CONSTRAINT "publication_signoffs_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "publication_signoff_requests"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

