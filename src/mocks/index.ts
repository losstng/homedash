export { generateSeedListings } from "./listings";
export { generateMockApplications, generateMockApplicationDe, generateMockApplicationEn } from "./applications";
export { generateMockMatches, type MockMatchWithListing } from "./matches";
export { mockDashboardApplications } from "./dashboard";
export { mockDashboardMatches } from "./dashboard";
export { mockDashboardSaved } from "./dashboard";
export { mockDashboardStats } from "./dashboard";
export { generateMockNotifications, generateMockNotificationPreferences } from "./notifications";
export {
  mockAdminStats,
  mockAdminUsers,
  mockScrapingJobs,
  mockScamReports,
  mockPayments,
  mockAIStats,
  mockPromptTemplates,
  mockSubscriptionOverview,
  mockPlatformAdapters,
  mockGDPRRequests,
  mockNotificationTemplates,
} from "./admin";
export type {
  MockAdminUser,
  MockPaymentRecord,
  MockAIStats,
  MockPromptTemplate,
  MockSubscriptionOverview,
  MockPlatformAdapter,
  MockGDPRRequest,
  MockNotificationTemplate,
} from "./admin";
