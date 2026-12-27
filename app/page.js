import { readFile } from 'node:fs/promises';
import { parseWeights } from '../lib/rank.js';
import Predictor from './predictor.js';

export default async function Page() {
  const [lastNames, firstNames] = await Promise.all(
    ['last_name.csv', 'first_name.csv'].map(async (file) =>
      parseWeights(await readFile(`data/${file}`, 'utf8'))),
  );

  return (
    <main className="container py-5" style={{ maxWidth: '56rem' }}>
      <header className="mb-4">
        <h1 className="display-6 fw-bold">あなたの学籍番号は？</h1>
        <p className="lead">氏名の読みとクラス人数を入力すると、あいうえお順で何番目になるかを予想します。</p>
      </header>
      <Predictor lastNames={lastNames} firstNames={firstNames} />
      <footer className="mt-4 small text-body-secondary">
        <p>名字は推計人数の上位100件を使用します。名は全国人口比が確認できていないため、公開データの有名な名の候補を読みごとに等重みで扱います。名字と名は独立と仮定し、完全に同じ読みは同順位です。</p>
        <p>データ出典：<a href="https://github.com/shuheilocale/japanese-personal-name-dataset">Japanese Personal Name Dataset</a>（<a href={`${process.env.PAGES_BASE_PATH ?? ''}/name-data-license.txt`}>MIT License</a>）</p>
      </footer>
    </main>
  );
}
