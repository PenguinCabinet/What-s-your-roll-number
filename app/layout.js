import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = {
  title: 'あなたの学籍番号は？',
  description: '氏名の読みとクラス人数から、あいうえお順の学籍番号を予想します。',
};

export default function RootLayout({ children }) {
  return <html lang="ja"><body className="bg-body-tertiary">{children}</body></html>;
}
