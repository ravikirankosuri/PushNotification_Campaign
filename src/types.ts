export type CampaignStatus = 'Draft' | 'Scheduled' | 'Live' | 'Paused' | 'Completed' | 'Archived';

export type CampaignType = 'One-time' | 'Scheduled' | 'Recurring' | 'Trigger-based' | 'Journey';

export type NotificationType = 'Push' | 'Data' | 'Hybrid' | 'In-App';

export type InAppPopupType = 'Modal' | 'Full Screen' | 'Banner' | 'Image Only';

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  type: CampaignType;
  notificationType: NotificationType;
  popupType?: InAppPopupType;
  createdAt: string;
  scheduledAt?: string;
  audience: string; // Segment ID or name
  displayFrequency?: 'every_time' | 'once_per_session' | 'once_per_day' | 'once_per_user' | 'specific_event';
  schedulingEventName?: string;
  schedulingEventParam?: string;
  startDate?: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  timezone?: string;
  capMaxPerUser?: number;
  capMaxPerDay?: number;
  capWaitHours?: number;
  buttons?: any[];
  buttonAppearance?: any;
  titleStyle?: any;
  messageStyle?: any;
  popupAppearance?: any;
  mediaConfig?: any;
  metrics: {
    sent?: number;
    delivered?: number;
    opened?: number;
    clicked?: number;
    views?: number;
    dismissals?: number;
    clicks?: number;
  };
}

export interface Segment {
  id: string;
  name: string;
  type: 'Static' | 'Dynamic';
  userCount: number;
  rules?: any[];
}

export interface Asset {
  id: string;
  url: string;
  description: string;
  status: 'Active' | 'Inactive';
  createdAt: string;
}

export interface ProfileSegment {
  source: string;
  segmentName: string;
  fieldName: string;
  type: string;
  values: string;
  allowFilter: string;
  insertVariable: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  roles: string[];
  status: 'Active' | 'Inactive';
  createdAt: string;
}

export interface Permission {
  page: string;
  edit: boolean;
  view: boolean;
  create: boolean;
  delete: boolean;
  approve: boolean;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: string;
  tenantName: string;
}

export type ReportType = 'summary' | 'funnel' | 'actions' | 'segments' | 'timeline' | 'platform' | 'channel' | 'failures' | 'inbox';

export interface RequestedReport {
  id: string;
  name: string;
  requestedAt: string;
  status: 'Processing' | 'Ready';
  downloadUrl?: string;
  filters: string;
}

export interface PopupSettings {
  entryAnimation: 'none' | 'fade' | 'slide_up' | 'slide_down' | 'slide_left' | 'slide_right' | 'scale' | 'bounce';
  entryDuration: number;
  entryCurve: 'ease-in' | 'ease-out' | 'linear';
  exitAnimation: 'none' | 'fade' | 'slide_up' | 'slide_down' | 'slide_left' | 'slide_right' | 'scale' | 'bounce';
  exitDuration: number;
  showOverlay: boolean;
  overlayOpacity: number;
  overlayColor: string;
  clickToClose: boolean;
  horizontalPosition: 'left' | 'center' | 'right';
  verticalPosition: 'top' | 'center' | 'bottom';
  width: string;
  maxWidth: string;
  height: string;
  aspectRatio: 'keep' | 'auto';
  padding: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  borderRadius: number;
  dropShadow: boolean;
  shadowBlur: number;
  shadowOffset: {
    x: number;
    y: number;
  };
}
