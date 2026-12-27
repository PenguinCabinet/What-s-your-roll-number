import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = {
  title: 'あなたの出席番号は？',
  description: '氏名とクラス人数から、あいうえお順の出席番号になるか予想します。',
};

export default function RootLayout({ children }) {
  return <html lang="ja"><body className="bg-body-tertiary">{children}</body></html>;
}
