declare module 'lucide-react-native' {
  import * as React from 'react';
  import { StyleProp, ViewStyle } from 'react-native';

  export interface IconProps {
    size?: number;
    color?: string;
    style?: StyleProp<ViewStyle>;
    strokeWidth?: number;
    className?: string;
  }

  export const Home: React.FC<IconProps>;
  export const ClipboardList: React.FC<IconProps>;
  export const FileText: React.FC<IconProps>;
  export const Bell: React.FC<IconProps>;
  export const Settings2: React.FC<IconProps>;
  export const HelpCircle: React.FC<IconProps>;
  export const Info: React.FC<IconProps>;
  export const LogOut: React.FC<IconProps>;
  export const Mail: React.FC<IconProps>;
  export const Phone: React.FC<IconProps>;
  export const QrCode: React.FC<IconProps>;
  export const ArrowRight: React.FC<IconProps>;
  export const CheckCircle2: React.FC<IconProps>;
  export const LoaderCircle: React.FC<IconProps>;
  export const AlertCircle: React.FC<IconProps>;
  export const User: React.FC<IconProps>;
  export const MessageCircleMore: React.FC<IconProps>;
  export const SendHorizontal: React.FC<IconProps>;
  export const RefreshCw: React.FC<IconProps>;
  export const SwitchCamera: React.FC<IconProps>;
  export const Calendar: React.FC<IconProps>;
  export const Clock: React.FC<IconProps>;
  export const Check: React.FC<IconProps>;
  export const X: React.FC<IconProps>;
  export const Trash2: React.FC<IconProps>;
  export const Pencil: React.FC<IconProps>;
  export const Plus: React.FC<IconProps>;
  export const UserPlus: React.FC<IconProps>;
  export const UsersRound: React.FC<IconProps>;
  export const ShieldCheck: React.FC<IconProps>;
  export const Printer: React.FC<IconProps>;
  export const CalendarClock: React.FC<IconProps>;
  export const Building2: React.FC<IconProps>;
  export const UserCheck: React.FC<IconProps>;
  export const CirclePause: React.FC<IconProps>;
  export const CirclePlay: React.FC<IconProps>;
  export const LockKeyhole: React.FC<IconProps>;
  export const Search: React.FC<IconProps>;
  export const Copy: React.FC<IconProps>;
  export const Download: React.FC<IconProps>;
  export const Eye: React.FC<IconProps>;
  export const EyeOff: React.FC<IconProps>;
  export const KeyRound: React.FC<IconProps>;

  // Aliases for compatibility with existing import names
  export const Settings = Settings2;
  export const MailIcon = Mail;
  export const PhoneIcon = Phone;
  export const BellIcon = Bell;
  export const ClipboardIcon = ClipboardList;
  export const FileTextIcon = FileText;
  export const HelpIcon = HelpCircle;
  export const InfoIcon = Info;
  export const QrCodeIcon = QrCode;
}
