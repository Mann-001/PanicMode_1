import { posthog } from "./posthogClient";

/**
 * Product analytics events, mapped to the PRD success metrics:
 *  - Activation:  sign_up_completed -> routine_saved -> task_created -> schedule_generated
 *  - Engagement:  task_created / schedule_generated per week
 *  - Plan realism: session_rescheduled vs reschedule_failed (high rates = unrealistic plans)
 *  - Feature adoption: task_created where task_type = "pinned"
 */
export type AnalyticsEvent =
  | "sign_up_completed"
  | "login_completed"
  | "routine_saved"
  | "task_created"
  | "task_updated"
  | "task_deleted"
  | "schedule_generated"
  | "session_rescheduled"
  | "reschedule_failed";

/** Send an event to PostHog. Never throws, so analytics can't break the app. */
export function track(event: AnalyticsEvent, properties: Record<string, unknown> = {}) {
  try {
    posthog.capture(event, properties);
  } catch (err) {
    console.warn(`Analytics event "${event}" failed`, err);
  }
}
