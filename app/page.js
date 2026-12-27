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
        <p className="lead">氏名とクラス人数から、あなたの出席番号を確率分布で予想します。</p>
      </header>
      <Predictor lastNames={lastNames} firstNames={firstNames} />
      <footer className="mt-4 small">
        <h2 className="h6 mt-3">データセット作成方法</h2>
        <ul className="mb-0">
          <li>名字：<a href="https://github.com/shuheilocale/japanese-personal-name-dataset">Japanese Personal Name Dataset</a>（<a href={`${process.env.PAGES_BASE_PATH ?? ''}/name-data-license.txt`}>MIT</a>）の全1,998件。重みは、各名字の推計人数を掲載分の合計人数で割った割合。</li>
          <li>名前：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7724864/">Ogihara の新生児名調査（2004〜2018年）</a>（<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>）の184種類の読み。重みは集計対象7,779人に占める割合。</li>
        </ul>
        <h2 className="h6 mt-3">アルゴリズムの算出方法</h2>
        <p>名字と名前の重みを掛け合わせ、自分より前に並ぶ氏名（名字+名前）の重みを足します。これで「自分より前の氏名の確率」と「自分より後の氏名」の確率がわかります。その確率から、二項分布で各出席番号になる確率を求めます。</p>
        <h2 className="h6 mt-3">ライセンス表記</h2>
        <p>名字のライセンス：<a href="https://github.com/shuheilocale/japanese-personal-name-dataset">Japanese Personal Name Dataset</a>（<a href={`${process.env.PAGES_BASE_PATH ?? ''}/name-data-license.txt`}>MIT License</a>）<br />
          名前のライセンス：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7724864/">Ogihara, Baby Names in Japan, 2004–2018</a>（<a href="https://creativecommons.org/publicdomain/zero/1.0/">データ：CC0 1.0</a>）</p>
        <p><a href="https://github.com/PenguinCabinet/What-s-your-roll-number">GitHubリポジトリ</a></p>
      </footer>
    </main>
  );
}
