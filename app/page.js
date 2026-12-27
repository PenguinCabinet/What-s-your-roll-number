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
        <p>名字は推計人数の上位100件、名は2004〜2018年の新生児名調査で各年・男女別の上位表記に現れた184種類の読みを、観測人数で重み付けして使います。調査で集計された範囲の分布なので、全国やクラス全体の実測値ではありません。名字と名は独立と仮定し、完全に同じ読みは同順位です。</p>
        <p>名字の出典：<a href="https://github.com/shuheilocale/japanese-personal-name-dataset">Japanese Personal Name Dataset</a>（<a href={`${process.env.PAGES_BASE_PATH ?? ''}/name-data-license.txt`}>MIT License</a>）<br />
          名の出典：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7724864/">Ogihara, Baby Names in Japan, 2004–2018</a>（<a href="https://creativecommons.org/publicdomain/zero/1.0/">データ：CC0 1.0</a>）</p>
      </footer>
    </main>
  );
}
