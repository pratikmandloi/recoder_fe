export interface Meeting {
  _id: string;
  title: string;
  platform: string;
  status: string;
  scheduledStart: string;
  scheduledEnd: string;
  joinUrl: string;
  clientId: string | { _id: string; name: string };
  botDisplayName?: string;
  notes?: string;
}

export interface Job {
  _id: string;
  status: string;
  scheduledAt: string;
  meetingId: {
    _id: string;
    title: string;
    platform: string;
  };
}

export interface JobLog {
  _id: string;
  eventType: string;
  message: string;
  createdAt: string;
}

export interface Recording {
  _id: string;
  meetingTitle: string;
  storageKey: string;
  fileSize: number;
  duration: number;
  publicOrSignedUrl: string;
  createdAt: string;
  companyName: string;
}

export interface Client {
  _id: string;
  name: string;
  email?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
