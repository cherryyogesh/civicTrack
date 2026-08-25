export const Roles = {
  CITIZEN: 'CITIZEN',
  FIELD_EMPLOYEE: 'FIELD_EMPLOYEE',
  MUNICIPAL_HEAD: 'MUNICIPAL_HEAD',
  STATE_ADMIN: 'STATE_ADMIN',
  SYSTEM_ADMIN: 'SYSTEM_ADMIN',
} as const;

export type RoleType = keyof typeof Roles;

export const ComplaintStatuses = {
  REGISTERED: 'REGISTERED',
  FORWARDED: 'FORWARDED',
  ASSIGNED: 'ASSIGNED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETION_SUBMITTED: 'COMPLETION_SUBMITTED',
  UNDER_VERIFICATION: 'UNDER_VERIFICATION',
  RESOLVED: 'RESOLVED',
  REOPENED: 'REOPENED',
  CLOSED: 'CLOSED',
  ROUTING_REVIEW_REQUIRED: 'ROUTING_REVIEW_REQUIRED',
} as const;

export type ComplaintStatusType = keyof typeof ComplaintStatuses;

export const Priorities = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL',
  EMERGENCY: 'EMERGENCY',
} as const;

export type PriorityType = keyof typeof Priorities;

export const SlaStatuses = {
  ON_TIME: 'ON_TIME',
  APPROACHING_DEADLINE: 'APPROACHING_DEADLINE',
  OVERDUE: 'OVERDUE',
  ESCALATED: 'ESCALATED',
} as const;

export type SlaStatusType = keyof typeof SlaStatuses;
