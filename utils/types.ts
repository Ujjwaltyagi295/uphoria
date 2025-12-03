export interface EventCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  location: string;
  type: 'morning' | 'night';
}

export interface PastStat {
  label: string;
  value: string;
}
