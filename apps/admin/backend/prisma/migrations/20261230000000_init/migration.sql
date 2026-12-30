-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('pending', 'published', 'failed');

-- CreateEnum
CREATE TYPE "ReviewGate" AS ENUM ('editorial', 'administrative');

-- CreateEnum
CREATE TYPE "ReviewTaskStatus" AS ENUM ('pending', 'in_progress', 'approved', 'changes_requested', 'rejected');

-- CreateEnum
CREATE TYPE "ReviewDecisionType" AS ENUM ('approve', 'request_changes', 'reject');

-- CreateEnum
CREATE TYPE "VerificationType" AS ENUM ('designer_identity', 'design_passport', 'designer_passport', 'credit');

-- CreateEnum
CREATE TYPE "VerificationCaseStatus" AS ENUM ('pending', 'approved', 'rejected');

-- CreateEnum
CREATE TYPE "VerificationDecisionType" AS ENUM ('approved', 'rejected');

-- CreateEnum
CREATE TYPE "ModerationEntityType" AS ENUM ('publication', 'design', 'collection', 'designer', 'passport', 'credit');

-- CreateTable
CREATE TABLE "publication_review_tasks" (
    "id" UUID NOT NULL,
    "publication_id" TEXT NOT NULL,
    "revision" INTEGER NOT NULL,
    "gate" "ReviewGate" NOT NULL,
    "status" "ReviewTaskStatus" NOT NULL DEFAULT 'pending',
    "title" TEXT,
    "slug" TEXT,
    "designerName" TEXT,
    "brand_org_id" TEXT,
    "review_package" JSONB,
    "source_event_id" TEXT,
    "decided_at" TIMESTAMPTZ(6),
    "decided_by_subject" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "publication_review_tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publication_decisions" (
    "id" UUID NOT NULL,
    "task_id" UUID NOT NULL,
    "publication_id" TEXT NOT NULL,
    "revision" INTEGER NOT NULL,
    "gate" "ReviewGate" NOT NULL,
    "decision" "ReviewDecisionType" NOT NULL,
    "note" TEXT,
    "decision_ref" TEXT NOT NULL,
    "decided_by_subject" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "publication_decisions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "verification_cases" (
    "id" UUID NOT NULL,
    "verification_type" "VerificationType" NOT NULL,
    "subject_ref" TEXT NOT NULL,
    "profile_id" TEXT,
    "passport_code" TEXT,
    "title" TEXT,
    "summary" TEXT,
    "status" "VerificationCaseStatus" NOT NULL DEFAULT 'pending',
    "source_event_id" TEXT,
    "evidence" JSONB,
    "decided_at" TIMESTAMPTZ(6),
    "decided_by_subject" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "verification_cases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "verification_decisions" (
    "id" UUID NOT NULL,
    "case_id" UUID NOT NULL,
    "verification_type" "VerificationType" NOT NULL,
    "subject_ref" TEXT NOT NULL,
    "profile_id" TEXT,
    "passport_code" TEXT,
    "decision" "VerificationDecisionType" NOT NULL,
    "note" TEXT,
    "decision_ref" TEXT NOT NULL,
    "decided_by_subject" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "verification_decisions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "moderation_actions" (
    "id" UUID NOT NULL,
    "entity_type" "ModerationEntityType" NOT NULL,
    "entity_id" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "decision_ref" TEXT NOT NULL,
    "issued_by_subject" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "moderation_actions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_log" (
    "id" UUID NOT NULL,
    "actor_subject" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_id" TEXT NOT NULL,
    "metadata" JSONB,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_log_pkey" PRIMARY KEY ("id")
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
CREATE UNIQUE INDEX "publication_review_tasks_source_event_id_key" ON "publication_review_tasks"("source_event_id");

-- CreateIndex
CREATE INDEX "publication_review_tasks_status_idx" ON "publication_review_tasks"("status");

-- CreateIndex
CREATE INDEX "publication_review_tasks_gate_status_idx" ON "publication_review_tasks"("gate", "status");

-- CreateIndex
CREATE UNIQUE INDEX "publication_review_tasks_publication_id_revision_gate_key" ON "publication_review_tasks"("publication_id", "revision", "gate");

-- CreateIndex
CREATE UNIQUE INDEX "publication_decisions_decision_ref_key" ON "publication_decisions"("decision_ref");

-- CreateIndex
CREATE INDEX "publication_decisions_publication_id_revision_idx" ON "publication_decisions"("publication_id", "revision");

-- CreateIndex
CREATE UNIQUE INDEX "verification_cases_source_event_id_key" ON "verification_cases"("source_event_id");

-- CreateIndex
CREATE INDEX "verification_cases_status_verification_type_idx" ON "verification_cases"("status", "verification_type");

-- CreateIndex
CREATE INDEX "verification_cases_subject_ref_idx" ON "verification_cases"("subject_ref");

-- CreateIndex
CREATE UNIQUE INDEX "verification_decisions_decision_ref_key" ON "verification_decisions"("decision_ref");

-- CreateIndex
CREATE INDEX "verification_decisions_subject_ref_idx" ON "verification_decisions"("subject_ref");

-- CreateIndex
CREATE UNIQUE INDEX "moderation_actions_decision_ref_key" ON "moderation_actions"("decision_ref");

-- CreateIndex
CREATE INDEX "moderation_actions_entity_type_entity_id_idx" ON "moderation_actions"("entity_type", "entity_id");

-- CreateIndex
CREATE INDEX "audit_log_entity_type_entity_id_idx" ON "audit_log"("entity_type", "entity_id");

-- CreateIndex
CREATE INDEX "audit_log_createdAt_idx" ON "audit_log"("createdAt");

-- CreateIndex
CREATE INDEX "outbox_events_status_next_attempt_at_idx" ON "outbox_events"("status", "next_attempt_at");

-- AddForeignKey
ALTER TABLE "publication_decisions" ADD CONSTRAINT "publication_decisions_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "publication_review_tasks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verification_decisions" ADD CONSTRAINT "verification_decisions_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "verification_cases"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

