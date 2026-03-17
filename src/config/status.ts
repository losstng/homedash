import type { ApplicationStatus } from "@/types";

export interface StatusConfig {
  label: string;
  color: string;
  icon?: string;
}

export const APPLICATION_STATUS: Record<ApplicationStatus, StatusConfig> = {
  draft: { label: "Draft", color: "bg-gray-100 text-gray-600", icon: "pencil" },
  sent: { label: "Sent", color: "bg-accent-300/20 text-accent-500", icon: "paper-airplane" },
  viewed: { label: "Viewed", color: "bg-primary-100 text-primary-700", icon: "eye" },
  responded: { label: "Responded", color: "bg-success/10 text-success", icon: "chat" },
  rejected: { label: "Rejected", color: "bg-danger/10 text-danger", icon: "x" },
  accepted: { label: "Accepted!", color: "bg-success/20 text-success", icon: "check" },
};

export const APPLICATION_STATUS_FILTERS: { label: string; value: ApplicationStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Sent", value: "sent" },
  { label: "Viewed", value: "viewed" },
  { label: "Responded", value: "responded" },
  { label: "Accepted", value: "accepted" },
  { label: "Rejected", value: "rejected" },
];

export const APPLICATION_SUMMARY_CARDS: { status: ApplicationStatus; label: string; color: string }[] = [
  { status: "draft", label: "Drafts", color: "text-gray-600" },
  { status: "sent", label: "Sent", color: "text-accent-500" },
  { status: "viewed", label: "Viewed", color: "text-primary-700" },
  { status: "responded", label: "Responded", color: "text-success" },
  { status: "accepted", label: "Accepted", color: "text-success" },
  { status: "rejected", label: "Rejected", color: "text-danger" },
];
