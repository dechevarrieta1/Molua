export interface InquiryEmailData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt?: string;
}

export function buildAdminNotificationEmail(data: InquiryEmailData): string;
export function buildVisitorConfirmationEmail(data: InquiryEmailData): string;
