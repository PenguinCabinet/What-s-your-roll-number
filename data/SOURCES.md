# 人名データ

出典：[Japanese Personal Name Dataset](https://github.com/shuheilocale/japanese-personal-name-dataset)。ライセンスは [`public/name-data-license.txt`](../public/name-data-license.txt) を参照。

- `last_name.csv`：`last_name_org.csv` を推計人数順に並べた上位100件。第3列は推計人数を2020年国勢調査の総人口（126,146,099人）で割った参考値。元データと分母の調査年を揃えた全国統計ではない。
- `first_name.csv`：`first_name_man_opti.csv` と `first_name_woman_opti.csv` を読みで重複排除した936件。表記は各読みの代表例。第3列は一律 `1` のモデル用重みで、人口比の実測値ではない。

いずれもヘッダーなしの `表記,読み,重み` 形式。計算時には姓・名ごとに重みの合計が1になるよう正規化する。
