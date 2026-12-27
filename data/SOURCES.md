# 人名データ

- `last_name.csv`：[Japanese Personal Name Dataset](https://github.com/shuheilocale/japanese-personal-name-dataset) の `last_name_org.csv` 全1,998件を推計人数順に収録（[MIT License](../public/name-data-license.txt)）。第3列は推計人数を2020年国勢調査の総人口（126,146,099人）で割った参考値。元データと分母の調査年を揃えた全国統計ではない。
- `first_name.csv`：Yuji Ogihara の[論文「Baby Names in Japan, 2004–2018」](https://pmc.ncbi.nlm.nih.gov/articles/PMC7724864/)が公開した [Data_Baby_Names_Japan.xlsx](https://osf.io/download/cdt6j/)（論文が明記するデータのライセンス：[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)）。`Boy`・`Girl` 両シートの2004〜2018年の `Number` を `Reading (Hiragana)` ごとに合算した184件。表記は各読みで観測人数が最多のもの。第3列は読みごとの観測人数を対象全7,779人（男児3,762人・女児4,017人）で割った標本内比率。元の標本は各年・男女別の表記上位10名から作られており、日本人口に占める割合ではない。

いずれもヘッダーなしの `表記,読み,重み` 形式。計算時には姓・名ごとに重みの合計が1になるよう正規化する。
