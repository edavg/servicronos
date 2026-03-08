export const USER_ROLES = {
  RUNNER: "runner",
  ADMIN: "admin",
  ORGANIZER: "organizer",
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

