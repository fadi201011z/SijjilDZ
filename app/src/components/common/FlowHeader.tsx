import { Header } from '../Header';

type Props = {
  showBack?: boolean;
  onBack?: () => void;
};

export function FlowHeader(_props: Props) {
  return (
    <div className="shrink-0 sm:overflow-hidden sm:rounded-t-[34px]">
      <Header />
    </div>
  );
}
