export type AdminUser = {
  email: string;
  displayName: string;
  role: string;
  /** True for the main system administrator account with full settings access. */
  isSystemAdmin?: boolean;
  /** Set for employee accounts linked to a citizen submission QR code. */
  qrCodeId?: string;
  qrCodePayload?: string;
  qrCodeLabel?: string;
};

export type LoginResult =
  | { ok: true; user: AdminUser }
  | { ok: false; error: string };
