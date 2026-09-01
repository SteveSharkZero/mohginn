# 十一景資料目錄

## 穩定順序

唯一場景數固定為 11。所有模式、導覽、文案、三份循環卡片與鍵盤順序共用下列索引：

| 索引 | 中文名 | Code | 時刻 | Runtime 資產 |
| ---: | --- | --- | --- | --- |
| 01 | 湖山晨光 | HUSHAN | 06:42 | `/ink-landscape.webp` |
| 02 | 雪嶺無聲 | XUELING | 05:58 | `/scenes/snow-ridge.webp` |
| 03 | 竹雨清響 | ZHUYU | 15:16 | `/scenes/bamboo-rain.webp` |
| 04 | 沙海孤光 | SHAHAI | 17:43 | `/scenes/desert-oasis.webp` |
| 05 | 海崖聽潮 | HAIYA | 16:08 | `/scenes/ocean-cliff.webp` |
| 06 | 楓谷晚照 | FENGGU | 09:21 | `/scenes/maple-gorge.webp` |
| 07 | 月瀑寒聲 | YUEPU | 23:47 | `/scenes/moon-waterfall.webp` |
| 08 | 春畦新雨 | CHUNQI | 07:12 | `/scenes/rain-terraces.webp` |
| 09 | 蓮池初曉 | LIANCHI | 05:31 | `/scenes/lotus-marsh.webp` |
| 10 | 雲寺天門 | YUNSI | 06:18 | `/scenes/cloud-temple.webp` |
| 11 | 火島暮潮 | HUODAO | 18:56 | `/scenes/volcanic-island.webp` |

不得在 DOM、文案陣列、CSS 與測試各維護另一套順序。資料記錄是唯一真相來源。

## 01｜湖山晨光

- 主題：晨光、層疊喀斯特山、平靜湖面、遠亭與飛鳥。
- Alt：晨光中的潑墨山巒與湖面。
- 題句：山色有無中。
- 敘事：光落下的地方，／就是山水。
- Accent：`#b8492e`。
- Wash one：`rgba(37, 76, 74, 0.7)`。
- Wash two：`rgba(43, 45, 42, 0.82)`。
- Ambient filter：`grayscale(.38) sepia(.13) contrast(.78) saturate(.65)`。
- 辨識不變量：湖面是最大留白；暖晨光與柿紅小焦點不能被其他場景複製。

## 02｜雪嶺無聲

- 主題：覆雪群峰、松樹、冰溪、清晨冷光。
- Alt：覆雪群峰、松樹與冰溪構成的潑墨冬景。
- 題句：雪盡見青山。
- 敘事：萬籟收進雪裡，／只剩一線天光。
- Accent：`#6d7f93`。
- Wash one：`rgba(89, 111, 135, 0.66)`。
- Wash two：`rgba(43, 50, 57, 0.76)`。
- Ambient filter：`grayscale(.28) contrast(.78) saturate(.54) hue-rotate(5deg)`。
- 辨識不變量：飛白與紙色承擔雪；不得用純白實心塊蓋滿山體。

## 03｜竹雨清響

- 主題：細雨竹林、濕石徑、微亮石燈。
- Alt：細雨中的竹林、石徑與微亮石燈。
- 題句：雨入竹聲深。
- 敘事：雨沿著竹影，／落成一片靜。
- Accent：`#536b58`。
- Wash one：`rgba(48, 78, 63, 0.7)`。
- Wash two：`rgba(72, 65, 51, 0.74)`。
- Ambient filter：`grayscale(.33) sepia(.08) contrast(.79) saturate(.58)`。
- 辨識不變量：垂直竹竿與斜向石徑形成構圖；不可變成另一張群峰湖景。

## 04｜沙海孤光

- 主題：夕陽沙丘、風蝕岩柱、藍綠綠洲。
- Alt：夕陽下的潑墨沙丘、岩柱與藍綠色綠洲。
- 題句：大漠起微瀾。
- 敘事：風把沙寫成浪，／遠方仍有水光。
- Accent：`#a56f38`。
- Wash one：`rgba(164, 112, 55, 0.62)`。
- Wash two：`rgba(42, 83, 83, 0.68)`。
- Ambient filter：`sepia(.2) contrast(.76) saturate(.72)`。
- 辨識不變量：暖赭沙浪與小面積冷色水面形成冷暖對比。

## 05｜海崖聽潮

- 主題：風暴海岸、墨色高崖、白浪衝擊。
- Alt：浪花撞擊高聳墨色海崖的風暴海岸。
- 題句：潮生萬壑間。
- 敘事：浪在崖下碎開，／化作一場白墨。
- Accent：`#315d63`。
- Wash one：`rgba(35, 79, 88, 0.72)`。
- Wash two：`rgba(37, 41, 42, 0.8)`。
- Ambient filter：`grayscale(.32) contrast(.82) saturate(.6)`。
- 辨識不變量：斜向浪勢與垂直海崖對撞；飛白用於浪花而非雪。

## 06｜楓谷晚照

- 主題：深秋峽谷、紅楓、河流與石橋。
- Alt：紅楓、河流與石橋交織的深秋峽谷。
- 題句：霜葉照秋水。
- 敘事：秋色沿著溪谷，／慢慢燃向遠山。
- Accent：`#ad4d30`。
- Wash one：`rgba(159, 67, 42, 0.68)`。
- Wash two：`rgba(72, 60, 48, 0.78)`。
- Ambient filter：`sepia(.13) contrast(.79) saturate(.68)`。
- 辨識不變量：柿紅只聚集於楓葉節點；山石仍由深墨主導。

## 07｜月瀑寒聲

- 主題：滿月、靛藍群峰、三層瀑布、夜霧。
- Alt：滿月下穿過靛藍群峰的三層瀑布。
- 題句：明月照飛泉。
- 敘事：月光越過山脊，／落進三疊飛泉。
- Accent：`#66739a`。
- Wash one：`rgba(54, 66, 106, 0.72)`。
- Wash two：`rgba(26, 31, 48, 0.84)`。
- Ambient filter：`grayscale(.2) contrast(.8) brightness(.72) saturate(.62) hue-rotate(8deg)`。
- 辨識不變量：月亮與垂直三疊飛泉是唯一焦點；整體亮度低於日景。

## 08｜春畦新雨

- 主題：雨後晨光、層層梯田、天空倒影。
- Alt：雨後晨光裡層層倒映天空的春日梯田。
- 題句：新雨滿春畦。
- 敘事：每一道水田，／都盛著清晨。
- Accent：`#647655`。
- Wash one：`rgba(75, 101, 72, 0.66)`。
- Wash two：`rgba(78, 72, 54, 0.74)`。
- Ambient filter：`grayscale(.28) sepia(.08) contrast(.76) saturate(.58)`。
- 辨識不變量：水平階梯曲線與水面反光建立節奏；不可出現高聳中央主峰。

## 09｜蓮池初曉

- 主題：粉色晨光、蓮花、水澤、遠山晨霧。
- Alt：粉色晨光、蓮花與遠山構成的寧靜水澤。
- 題句：荷香渡水來。
- 敘事：晨霧尚未離開，／蓮已向光而開。
- Accent：`#ad6e69`。
- Wash one：`rgba(165, 104, 103, 0.58)`。
- Wash two：`rgba(75, 94, 86, 0.7)`。
- Ambient filter：`grayscale(.2) sepia(.09) contrast(.73) saturate(.52)`。
- 辨識不變量：近景蓮葉與低平水澤；煙粉色只作晨光與花瓣。

## 10｜雲寺天門

- 主題：雲海日出、古寺、穿雲石階、高山門徑。
- Alt：日出雲海之上、石階盡頭的高山古寺。
- 題句：雲深不知處。
- 敘事：石階穿過雲海，／抵達日出的地方。
- Accent：`#9a7653`。
- Wash one：`rgba(89, 101, 126, 0.62)`。
- Wash two：`rgba(123, 91, 58, 0.7)`。
- Ambient filter：`grayscale(.26) sepia(.12) contrast(.76) saturate(.58)`。
- 辨識不變量：石階是由下往上的導視主軸；寺院保持小尺度，避免變成建築主視覺。

## 11｜火島暮潮

- 主題：暮色火山島、餘火、黑岩岸與海潮。
- Alt：餘火映照海潮與黑色岩岸的潑墨火山島。
- 題句：燼火映滄海。
- 敘事：山腹仍有微光，／海替它收住餘燼。
- Accent：`#c24d30`。
- Wash one：`rgba(178, 57, 35, 0.68)`。
- Wash two：`rgba(24, 49, 52, 0.84)`。
- Ambient filter：`grayscale(.22) sepia(.08) contrast(.84) brightness(.78) saturate(.66)`。
- 辨識不變量：熔岩色只佔小面積；冷青海潮與炭黑山體維持主面積。

## 修改檢查表

新增、刪除、重新排序或重命名任何場景時，同一變更必須確認：

- 唯一場景總數。
- 模式與場景按鈕顯示的分母。
- 三份循環卡片總數。
- active 索引 modulo。
- 鍵盤最短循環距離。
- 圖片 alt、中文名、code、time、quote、statement。
- document title。
- accent、wash colors、ambient filter。
- 原始 PNG 與 runtime WebP 成對存在。
- 所有 URL 回應成功且沒有孤兒資產。

