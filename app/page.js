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
        <h1 className="display-6 fw-bold">あなたの出席番号は？</h1>
        <p className="lead">氏名の読みとクラス人数を入力すると、あいうえお順で何番目になるかを予想します。</p>
      </header>
      <Predictor lastNames={lastNames} firstNames={firstNames} />
      <footer className="mt-4 small text-body-secondary">
        <ul className="mb-0">
          <li>名字：<a href="https://github.com/shuheilocale/japanese-personal-name-dataset">Japanese Personal Name Dataset</a>（<a href={`${process.env.PAGES_BASE_PATH ?? ''}/name-data-license.txt`}>MIT</a>）の上位100件。重みは上位100件の推計人数に占める割合。</li>
          <li>名前：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7724864/">Ogihara の新生児名調査（2004〜2018年）</a>（<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>）の184種類の読み。重みは集計対象7,779人に占める割合。</li>
        </ul>
      </footer>
    </main>
  );
}
