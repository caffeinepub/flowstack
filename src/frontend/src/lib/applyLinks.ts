export const PLAN_LINKS = {
  foundation: 'https://DoSphere.so/r/WOzgek',
  acceleration: 'https://DoSphere.so/r/2EPZO9',
  enterprise: 'https://DoSphere.so/r/aQdyZb'
} as const;

export type PlanType = keyof typeof PLAN_LINKS;
