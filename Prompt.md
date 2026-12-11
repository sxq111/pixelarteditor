# 300 道各国美食半写实无黑边图集 Prompt（12 组 × 5×5 网格）

| 编号 | 主题区域 | 对应 ID | 保存文件名 |
| :--- | :--- | :--- | :--- |
| Sheet 01 | 中华八大菜系与地方硬菜 | `1101–1125` | `sheet_01.png` |
| Sheet 02 | 中华夜市小吃、面点与传统茶点 | `1126–1150` | `sheet_02.png` |
| Sheet 03 | 日本料理精选（刺身、拉面、锅物与和菓子） | `1151–1175` | `sheet_03.png` |
| Sheet 04 | 韩国与东南亚风味料理 | `1176–1200` | `sheet_04.png` |
| Sheet 05 | 印度、南亚与中东西亚风味 | `1201–1225` | `sheet_05.png` |
| Sheet 06 | 法国与意大利经典大菜 | `1226–1250` | `sheet_06.png` |
| Sheet 07 | 西班牙、葡萄牙与地中海风味 | `1251–1275` | `sheet_07.png` |
| Sheet 08 | 德国、中东欧、北欧与英伦风味 | `1276–1300` | `sheet_08.png` |
| Sheet 09 | 北美经典料理与街头风味 | `1301–1325` | `sheet_09.png` |
| Sheet 10 | 拉丁美洲、加勒比与非洲大洋洲风味 | `1326–1350` | `sheet_10.png` |
| Sheet 11 | 欧洲经典烘焙、酥点与下午茶名点 | `1351–1375` | `sheet_11.png` |
| Sheet 12 | 亚洲与世界人气甜品、饮品与潮流甜点 | `1376–1400` | `sheet_12.png` |

> [!TIP]
> **使用流程（约 5 分钟）**
> 1. 在网页版 Gemini（Pro）中依次新建或逐条发送下方 **Sheet 01 ～ Sheet 12** 共 12 段英文 Prompt（每张请尽量生成 **1:1 方形高清原图**）。
> 2. 将下载的 12 张图直接保存到项目的 `raw-sheets/` 文件夹（已自动加入 `.gitignore`），命名为 `sheet_01.png` ～ `sheet_12.png`（`.jpg` / `.webp` / `.png` 格式均可，脚本自动识别）。
>    - 保存目录：[raw-sheets/](file:///Users/sxq/projs/ttcolor-map-source/raw-sheets)
> 3. **强烈建议先只生成 `sheet_01` 放进去告诉我一声**，我先帮你切片做 `160×160 · ≤ 14 色` 实测看效果；确认完全满意后，你再把剩下 11 张放进去，我一键全自动切片、14 色量化、抠图质检并更新至 **1,400 张**地图库！

> [!IMPORTANT]
> 如果网页版某张偶尔带了网格线、文字标签、不是 5×5 或某格被裁边，直接点「重新生成」即可；无需自己修图或去底，我这边的自动脚本会统一去除 `#4A6B8A` 蓝底并精修边缘。

---

## Sheet 01：中华八大菜系与地方硬菜（`1101–1125`，保存为 `sheet_01.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of Classic Regional Chinese Main Dishes on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Hunan Steamed Fish Head blanketed in bright chopped red & green chilies on an oval white platter; (2) Jiangnan Beggars Chicken glossy mahogany roast chicken nestled inside opened steamed lotus leaves; (3) Sichuan Boboji assorted bamboo skewers of chicken and vegetables soaking in sesame chili oil inside a terracotta clay bowl; (4) Xinjiang Big Plate Chicken rich red-braised chicken with golden potatoes, red & green bell peppers, and wide belt noodles on a large cream platter; (5) Hangzhou West Lake Vinegar Fish whole poached carp glazed in glossy amber sweet-sour sauce with julienned ginger on an oval dish.
Row 2: (1) Sichuan Fuqi Feipian thinly sliced spiced beef in glistening chili oil topped with roasted peanuts, sesame, and cilantro; (2) Cantonese Poached Green Choy Sum stalks neatly aligned and drizzled with glossy dark oyster sauce and crisp golden garlic; (3) Cantonese Crispy-Skinned Roast Goose chopped mahogany slices neatly arrayed on a white plate with a tiny cup of amber plum sauce; (4) Cantonese Honey-Glazed BBQ Char Siu ruby-caramelized roasted pork slices garnished with green bok choy; (5) Cantonese Claypot Rice in a brown earthenware pot topped with sliced cured sausages, glossy soy sauce, and emerald bok choy.
Row 3: (1) Yangzhou Golden Fried Rice fluffy egg-coated rice mound studded with pink shrimp, diced ham, green peas, and scallions in a cream bowl; (2) Northeastern Stewed Chicken with wild hazel mushrooms and glass noodles simmering in a brown clay pot; (3) Northeastern Iron-Pot Braised Goose hearty amber stew in a dark cast-iron pot rimmed with golden cornmeal flatbreads; (4) Northeastern Disanxian glossy stir-fried golden potatoes, purple eggplant, and bright green peppers in savory brown glaze; (5) Sichuan Garlic Pork Belly thin rolled pork belly and cucumber ribbons drizzled with rich red chili garlic oil.
Row 4: (1) Chongqing Maoxuewang fiery crimson chili broth pot packed with duck blood cubes, luncheon meat, tripe, and bean sprouts; (2) Chongqing Laziji golden crispy bite-sized chicken morsels tossed with a vibrant mound of dried red chilies and toasted sesame; (3) Sichuan Yuxiang Shredded Pork glossy reddish-amber stir-fry with dark wood-ear mushrooms, bamboo shoots, and scallions; (4) Shandong Scallion-Braised Sea Cucumber glossy dark glazed sea cucumbers paired with caramelized golden-brown scallion stalks; (5) Shandong Jiuzhuan Dachang glossy mahogany coiled glazed braised pork pieces garnished with fresh green cilantro on a white plate.
Row 5: (1) Whole Steamed Bright Orange-Red Hairy Crab tied with straw beside a tiny dish of ginger black vinegar; (2) Mound of glossy bright red Sichuan Spicy Crawfish tossed with green scallions, garlic, and dried chilies on a wide platter; (3) Whole Glossy Crispy-Skinned Cantonese Roast Pigeon mahogany brown served with a bright yellow lemon wedge and spiced salt; (4) Crispy Golden Salt & Pepper Mantis Shrimp tossed with red chili rings, crispy garlic crumbs, and green onions; (5) Dry-Pot Cauliflower seared golden florets stir-fried with crispy pork belly slices and red chilies in a dark iron griddle pan.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 湖南剁椒鱼头、2. 江南叫花鸡、3. 乐山红油钵钵鸡、4. 新疆大盘鸡、5. 杭州西湖醋鱼
- **第 2 行**：6. 川味夫妻肺片、7. 广式蚝油白灼菜心、8. 广式脆皮烧鹅、9. 广式蜜汁叉烧、10. 广式腊味煲仔饭
- **第 3 行**：11. 扬州金丝蛋炒饭、12. 东北小鸡炖蘑菇、13. 东北铁锅炖大鹅、14. 东北地三鲜、15. 川味蒜泥白肉
- **第 4 行**：16. 重庆毛血旺、17. 歌乐山辣子鸡、18. 川味鱼香肉丝、19. 鲁菜葱烧海参、20. 鲁菜九转大肠
- **第 5 行**：21. 清蒸阳澄湖大闸蟹、22. 麻辣十三香小龙虾、23. 广式脆皮红烧乳鸽、24. 椒盐皮皮虾、25. 湘味干锅有机花菜

</details>

---

## Sheet 02：中华夜市小吃、面点与传统茶点（`1126–1150`，保存为 `sheet_02.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of Chinese Street Food, Regional Noodles & Tea Pastries on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Lanzhou Hand-Pulled Beef Noodle Soup clear golden broth with white noodles, sliced beef, translucent radish, red chili oil, and cilantro; (2) Wuhan Hot Dry Noodles alkaline yellow noodles coated in rich toasted sesame paste topped with diced pickled radish and scallions; (3) Sichuan Dan Dan Noodles in velvety chili-sesame broth topped with crispy minced pork, preserved greens, and chopped scallions; (4) Beijing Zhajiangmian thick white noodles topped with glossy dark fermented bean pork sauce and neat piles of julienned cucumber, radish, and edamame; (5) Shaanxi Biangbiang ultra-wide hand-pulled belt noodles topped with sizzling red chili flakes, minced garlic, scallions, and bok choy.
Row 2: (1) Liuzhou Luosifen bright red-orange broth rice noodles loaded with crispy fried tofu skin, peanuts, sour bamboo shoots, and wood ear; (2) Nanjing Duck Blood & Vermicelli Soup savory clear broth bowl with silky duck blood cubes, golden tofu puffs, glass noodles, and cilantro; (3) Xiamen Shacha Noodles rich orange-brown satay peanut broth topped with prawns, squid, tofu puffs, and leafy greens; (4) Cantonese Wonton Noodle Soup golden springy egg noodles in clear amber broth with plump shrimp wontons and yellow chives; (5) Guilin Rice Noodles white round noodles topped with crispy roast pork slices, roasted peanuts, pickled green beans, and chili.
Row 3: (1) Four Xinjiang Charcoal-Grilled Lamb Skewers dusted heavily with golden cumin and red chili flakes on a rustic wooden tray; (2) Three Charcoal-Grilled Oysters on half shells bubbling with golden minced garlic, red chili specks, and chopped green onions; (3) Two Sizzling Teppanyaki Whole Grilled Squid on bamboo skewers brushed with glossy red-brown BBQ glaze and toasted white sesame; (4) Northeastern Kaolengmian folded golden grilled noodle wrap filled with egg, sliced sausage, cilantro, and sweet-savory glaze in a paper boat; (5) Paper basket of crispy golden Taiwanese Popcorn Chicken bites garnished with dark green fried basil leaves and pepper.
Row 4: (1) Crispy Golden-Brown Hong Kong Egg Waffle spherical bubble-grid sheet folded upright inside a kraft paper cone; (2) Two thick round golden Taiwanese Wheel Cakes with one broken open showing glossy dark red adzuki bean filling; (3) Cantonese Lo Mai Gai dark green steamed lotus leaf unfolded to reveal savory sticky rice with braised chicken and shiitake mushroom; (4) Five golden-bottomed Pan-Fried Crescent Potsticker Dumplings arranged neatly with lacy crispy skirts on an oval plate; (5) Stacked wedges of golden flaky multi-layered Chinese Scallion Pancake speckled with bright green scallion bits.
Row 5: (1) Beijing Lvdagun rolled glutinous rice cake slices showing dark red bean spirals heavily dusted in warm yellow roasted soybean flour; (2) Golden rectangular Taiwanese Pineapple Cakes with one halved to reveal glistening dark amber pineapple jam filling; (3) Four pale golden-yellow Chinese Mung Bean Cakes embossed with delicate floral relief patterns on a cream ceramic dish; (4) Sichuan Bingfen glistening translucent amber ice jelly bowl topped with crushed peanuts, red hawthorn flakes, raisins, and white sesame; (5) Cantonese Double-Skin Milk velvety ivory steamed milk custard in a ceramic bowl crowned with sweet glossy red adzuki beans.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 兰州牛肉拉面、2. 武汉芝麻热干面、3. 成都红油担担面、4. 老北京炸酱面、5. 陕西油泼扯面
- **第 2 行**：6. 柳州酸笋螺蛳粉、7. 南京鸭血粉丝汤、8. 厦门海鲜沙茶面、9. 广式竹升云吞面、10. 桂林脆皮卤菜粉
- **第 3 行**：11. 新疆红柳烤羊肉串、12. 夜市炭烤蒜蓉生蚝、13. 铁板酱爆大鱿鱼、14. 东北铁板烤冷面、15. 台湾罗勒盐酥鸡
- **第 4 行**：16. 香港街头鸡蛋仔、17. 台湾红豆车轮饼、18. 广式荷叶糯米鸡、19. 金黄鲜肉锅贴、20. 葱油千层手抓饼
- **第 5 行**：21. 老北京红豆驴打滚、22. 台湾金砖凤梨酥、23. 传统印纹绿豆糕、24. 川渝红糖冰粉、25. 顺德红豆双皮奶

</details>

---

## Sheet 03：日本料理精选（刺身、拉面、锅物与和菓子）（`1151–1175`，保存为 `sheet_03.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of Japanese Sashimi, Ramen, Hot Pots & Wagashi on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Japanese Assorted Sashimi Platter with bright orange salmon, ruby tuna, and white sea bream slices on green shiso leaf with wasabi on a dark wooden board; (2) Kaisendon Seafood Rice Bowl overflowing with salmon, tuna, sweet shrimp, yellow tamago, and glistening orange ikura roe; (3) Japanese Salmon & Ikura Donburi glistening bright orange salmon roe pearls and flaked grilled salmon over white rice with shredded nori; (4) Sendai Charcoal-Grilled Sliced Beef Tongue with appetizing grill marks served alongside pickled green peppers and lemon wedge; (5) Glossy Caramelized Teriyaki Chicken slices over steamed white rice topped with toasted sesame seeds, broccoli, and green scallions.
Row 2: (1) Tokyo Shoyu Ramen clear amber soy broth with curly noodles, braised chashu pork, pink-swirl narutomaki, bamboo shoots, and nori sheet; (2) Hakata Creamy White Tonkotsu Pork-Bone Ramen with soft-boiled ajitama egg halves, chashu slices, black wood-ear strips, and green onions; (3) Japanese Tsukemen thick glossy cold noodles topped with nori and lime beside a rich steaming dark dipping broth bowl; (4) Steaming Japanese Udon thick white noodles in golden dashi broth topped with two crispy golden prawn tempura and scallions; (5) Japanese Gyudon thinly sliced simmered beef and sweet onions over rice crowned with a wobbly poached onsen egg and red pickled ginger.
Row 3: (1) Whole Salt-Grilled Silver-Golden Pacific Saury with crisp seared skin served on a rectangular ceramic plate with grated white daikon and green sudachi lime; (2) Japanese Kamameshi dark cast-iron rice pot brimming with seasoned rice, flaked salmon, orange roe, shiitake mushrooms, and green peas; (3) Golden Panko-Breaded Fried Oysters served with shredded green cabbage, yellow lemon wedge, and creamy white tartar sauce; (4) Hakata Motsunabe shallow metal hot pot neatly arranged with vibrant green garlic chive bundles, cabbage, tofu, and red chili rings; (5) Japanese Oden earthenware pot simmering translucent daikon radish rounds, boiled egg, chikuwa fish cake, triangle konjac, and yellow mustard.
Row 4: (1) Mound of crispy golden-brown Japanese Karaage fried chicken pieces on parchment paper with lemon wedge and fresh parsley; (2) Two triangular Japanese Yaki Onigiri grilled rice balls with glossy caramelized soy-sauce crust and sesame on a small wood board; (3) Line of sliced Dragon Sushi Rolls layered with glossy green avocado scales, glazed roasted eel, sesame seeds, and sweet tare drizzle; (4) Fluffy Golden Omelette draped over seasoned rice drenched half-and-half in glossy dark brown demi-glace sauce and bright parsley; (5) Thick Juicy Glazed Hamburg Steak sizzling on an oval black iron skillet alongside buttered corn, glazed carrots, and broccoli.
Row 5: (1) Two wooden skewers of glossy pastel pink, white, and matcha-green Japanese Hanami Dango mochi balls on a natural wooden tray; (2) Soft jiggly Japanese Warabimochi cubes dusted generously in vibrant matcha green and golden roasted soybean kinako powder on a green bamboo leaf; (3) Clean rectangular slices of glossy dark burgundy Japanese Yokan red bean jelly embedded with golden candied chestnut pieces on a ceramic plate; (4) Two pastel pink Japanese Sakura Mochi rice cakes wrapped gently in deep green pickled cherry leaves on a cream dish; (5) Warm dark lacquer bowl of glossy sweet red bean Zenzai soup topped with two puffed golden-charred toasted square mochi.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 豪华刺身拼盘、2. 北海海鲜散寿司丼、3. 三文鱼籽亲子丼、4. 仙台炭烤厚切牛舌、5. 照烧脆皮鸡排饭
- **第 2 行**：6. 东京经典酱油拉面、7. 博多浓汤豚骨拉面、8. 浓厚豚骨鱼介沾面、9. 天妇罗大虾乌冬面、10. 日式温泉蛋牛丼
- **第 3 行**：11. 炉端盐烤秋刀鱼、12. 日式三文鱼釜饭、13. 广岛金黄炸牡蛎、14. 博多韭菜牛肠锅、15. 日式关东煮砂锅
- **第 4 行**：16. 日式酥脆唐扬鸡块、17. 炭火酱油烤饭团、18. 鳗鱼牛油果龙卷寿司、19. 日式流心蛋包饭、20. 和风铁板汉堡肉排
- **第 5 行**：21. 日式三色花见团子、22. 宇治抹茶蕨饼、23. 栗子红豆羊羹、24. 关西盐渍樱花饼、25. 日式烤年糕红豆汤

</details>

---

## Sheet 04：韩国与东南亚风味料理（`1176–1200`，保存为 `sheet_04.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of Korean & Southeast Asian Signature Dishes on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Korean Samgyeopsal sizzling golden pork belly strips on a dark grill pan with roasted garlic cloves, red kimchi, and green lettuce; (2) Korean Sundubu Jjigae bubbling crimson spicy stew in a dark clay pot filled with soft white tofu, clams, raw egg yolk, and scallions; (3) Korean Ganjang Gejang halved raw crab glistening with rich orange roe and amber soy marinade garnished with red chili and green onion; (4) Korean Jajangmyeon thick noodles blanketed in glossy jet-brown black bean pork sauce topped with crisp julienned green cucumber and yellow radish; (5) Korean Jjamppong fiery red seafood noodle soup packed with mussels, pink shrimp, scored squid, and bright green bok choy.
Row 2: (1) Korean Tangsuyuk crispy golden fried pork strips drizzled with glossy amber sweet-sour glaze studded with pineapple, carrot, and cucumber; (2) Korean LA Galbi caramelized cross-cut marinated beef short ribs gleaming with glossy glaze, toasted white sesame, and sliced scallions; (3) Korean Gamjatang hearty red-brown pork neck bone and potato stew in a dark clay pot topped with perilla leaves and ground perilla seeds; (4) Korean Japchae glistening amber glass sweet-potato noodles tossed with colorful strips of spinach, carrot, yellow egg, beef, and shiitake; (5) Two golden pan-fried Korean Hotteok griddle pancakes with one bitten open revealing oozing dark brown cinnamon sugar and crushed nuts.
Row 3: (1) Thai Pad Thai tangled amber rice noodles with plump pink prawns, bean sprouts, chopped peanuts, green chives, and a fresh lime wedge; (2) Thai Som Tum crisp shredded green papaya salad tossed with red cherry tomatoes, green long beans, roasted peanuts, and dried shrimp; (3) Thai Massaman Curry rich velvety terracotta-brown coconut beef curry with tender potato chunks, roasted peanuts, and cinnamon stick; (4) Thai Pad Kra Pao savory minced pork stir-fried with green holy basil and red chilies beside white rice crowned with a crispy-edged fried egg; (5) Thai Gai Yang golden-charred herb-grilled chicken pieces paired with a tiny woven bamboo sticky-rice basket and red chili dip.
Row 4: (1) Three translucent rice-paper Vietnamese Goi Cuon fresh spring rolls showing pink prawns, green herbs, and vermicelli beside brown peanut dipping sauce; (2) Vietnamese Bun Cha grilled caramelized pork patties and slices floating in amber dipping broth alongside white rice vermicelli and fresh herbs; (3) Vietnamese Banh Xeo large folded crisp turmeric-yellow crepe stuffed with pink shrimp, pork slices, bean sprouts, and green lettuce; (4) Singaporean Chili Crab whole bright red mud crab coated in thick glossy tomato-chili egg sauce accompanied by two golden fried mantou buns; (5) Malaysian Nasi Lemak fragrant rice mound on a green banana leaf surrounded by crimson sambal paste, boiled egg half, cucumber, peanuts, and crispy anchovies.
Row 5: (1) Penang Char Kway Teow smoky dark-glazed flat rice noodles wok-tossed with plump prawns, egg, bean sprouts, red chili, and green chives; (2) Indonesian Beef Rendang deeply caramelized rich dark mahogany dry spiced coconut beef chunks garnished with kaffir lime leaves and red chili; (3) Indonesian Nasi Goreng amber sweet-soy fried rice crowned with a sunny-side-up fried egg, crispy white prawn crackers, cucumber, and tomato; (4) Filipino Lechon Kawali chopped golden blistered-skin crispy pork belly pieces arranged neatly on a wood plate with amber dipping sauce; (5) Burmese Lahpet Thoke colorful circular arrangement of emerald fermented tea leaves, crispy yellow split peas, peanuts, tomato, and shredded cabbage.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 韩式铁盘烤五花肉、2. 韩式嫩豆腐海鲜锅、3. 韩式酱油腌生蟹、4. 韩式黑酱炸酱面、5. 韩式海鲜辣汤面
- **第 2 行**：6. 韩式糖醋酥炸肉、7. 韩式炭烤牛排骨、8. 韩式土豆脊骨锅、9. 韩式麻油杂菜粉丝、10. 韩式黑糖坚果糖饼
- **第 3 行**：11. 泰式鲜虾炒金边粉、12. 泰式青木瓜沙拉、13. 泰式玛莎曼咖喱牛、14. 泰式打抛猪肉饭、15. 泰式炭烤鸡配竹筒糯米
- **第 4 行**：16. 越南鲜虾水晶春卷、17. 越南炭烤猪肉米粉、18. 越南脆皮黄煎饼、19. 新加坡辣椒螃蟹配馒头、20. 马来香蕉叶椰浆饭
- **第 5 行**：21. 槟城炭炒海鲜粿条、22. 印尼巴东仁当牛肉、23. 印尼鲜虾蛋炒饭、24. 菲律宾脆皮烤猪腩、25. 缅甸茶叶坚果拌沙拉

</details>

---

## Sheet 05：印度、南亚与中东西亚风味（`1201–1225`，保存为 `sheet_05.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of Indian, South Asian & Middle Eastern Specialties on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Indian Tandoori Chicken vibrant charred crimson-orange spiced chicken legs served with red onion rings, lime wedge, and green mint chutney; (2) Indian Palak Paneer rich emerald-green pureed spinach curry studded with seared golden-white paneer cheese cubes and a cream swirl in a copper bowl; (3) Indian Chana Masala spiced amber chickpea curry garnished with cilantro alongside two puffy golden fried puri flatbreads; (4) South Indian Masala Dosa long rolled golden-brown crispy crepe on a green banana leaf beside small bowls of coconut chutney and orange sambar; (5) Indian Dal Makhani velvety dark terracotta slow-simmered lentil stew finished with a graceful cream spiral and butter pat in a copper handi.
Row 2: (1) Indian Chicken Tikka Masala charred chicken chunks in bright velvety orange-red spiced tomato curry accompanied by blistered garlic naan; (2) Three charred minced-lamb Indian Seekh Kebabs glistening with spices served with green mint chutney, lemon, and sliced red onions; (3) Indian Pani Puri six crisp golden hollow round puri shells stuffed with spiced potato and chickpeas beside a small cup of emerald mint-tamarind water; (4) Four glossy mahogany-brown Indian Gulab Jamun milk dough balls soaking in golden cardamom syrup topped with bright green pistachio slivers; (5) Sri Lankan Egg Hopper crisp lacy bowl-shaped golden rice crepe cradling a glossy sunny-side-up egg in its center beside red coconut sambol.
Row 3: (1) Six plump circular-pleated Nepalese Steamed Momo dumplings arranged around a central dipping bowl of vibrant orange-red roasted tomato achar; (2) Turkish Karniyarik roasted split purple eggplant stuffed generously with spiced minced beef, baked tomato slice, green pepper, and parsley; (3) Turkish Pide elongated golden boat-shaped baked flatbread filled with melted cheese, spiced sausage slices, and a glossy baked egg yolk; (4) Turkish Adana Kebab long charred spiced minced lamb skewer served over warm lavash flatbread with roasted red tomato and green pepper; (5) Four diamond-cut golden flaky Turkish Baklava pastries drenched in honey syrup and generously crowned with bright green crushed pistachios.
Row 4: (1) Turkish Kunefe round crispy golden shredded kataifi pastry baked in a small copper pan topped with vibrant green pistachio dust and kaymak cream; (2) Lebanese Tabbouleh bright emerald finely chopped parsley and bulgur salad studded with ruby diced tomatoes and lemon wedge in a cream bowl; (3) Four golden-brown torpedo-shaped Lebanese Kibbeh bulgur-and-meat croquettes with one halved showing spiced pine-nut filling beside lemon wedges; (4) Creamy smoky Baba Ganoush eggplant dip swirled with golden olive oil, ruby pomegranate jewels, and parsley in a terracotta bowl; (5) Arabian Chicken Mandi fragrant saffron yellow-and-white basmati rice platter crowned with spiced roasted chicken, toasted almonds, and raisins.
Row 5: (1) Persian Chelo Kabab two charred ridged minced beef skewers paired with fluffy saffron-topped rice, pat of butter, and roasted whole red tomato; (2) Persian Fesenjan rich dark walnut-pomegranate chicken stew glistening with ruby pomegranate seeds served beside saffron rice; (3) Saudi Lamb Kabsa aromatic spiced brown rice platter topped with tender roasted lamb shank, toasted golden almonds, and dried black lime; (4) Shakshuka bubbling spiced red tomato and bell pepper sauce in a dark cast-iron skillet cradling three sunny baked eggs, feta crumbles, and parsley; (5) Yemeni Saltah hearty spiced meat-and-vegetable stew bubbling in a dark stone pot topped with whipped ivory-green fenugreek foam and warm flatbread.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 印度坦都里炭烤鸡、2. 印度菠菜奶酪咖喱、3. 印度鹰嘴豆咖喱配炸饼、4. 南印黄金脆米饼、5. 印度奶油黑扁豆煲
- **第 2 行**：6. 印度玛莎拉烤鸡咖喱、7. 印度香料烤肉串、8. 印度酥脆空心球、9. 印度玫瑰糖浆奶球、10. 斯里兰卡蛋碗煎饼
- **第 3 行**：11. 尼泊尔蒸饺配番茄酱、12. 土耳其烤茄子酿肉、13. 土耳其船形芝士烤饼、14. 土耳其阿达纳烤肉、15. 土耳其开心果千层蜜饼
- **第 4 行**：16. 土耳其拉丝奶酪丝饼、17. 黎巴嫩欧芹麦粒沙拉、18. 黎巴嫩香酥炸肉球、19. 中东石榴茄子芝麻泥、20. 阿拉伯藏红花烤鸡饭
- **第 5 行**：21. 伊朗藏红花烤肉饭、22. 伊朗石榴核桃炖鸡、23. 沙特香料手抓羊排饭、24. 中东番茄水波蛋铁锅、25. 也门石锅慢炖羊肉

</details>

---

## Sheet 06：法国与意大利经典大菜（`1226–1250`，保存为 `sheet_06.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of Classic French & Italian Main Courses on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) French Bouillabaisse rich golden-orange saffron seafood stew packed with mussels, prawns, and fish chunks topped with a rouille toast crouton; (2) French Ratatouille concentric spiral of thinly sliced red tomato, yellow squash, green zucchini, and purple eggplant baked in a dark skillet; (3) French Coq au Vin deep burgundy wine-braised chicken thighs with glossy pearl onions, button mushrooms, bacon lardons, and thyme in a red-brown cocotte; (4) French Blanquette de Veau tender veal chunks in velvety ivory cream sauce with bright orange carrot coins, mushrooms, and green parsley; (5) French Escargots six snail shells nestled in a dimpled ceramic baking dish brimming with vibrant emerald garlic-parsley butter.
Row 2: (1) French Pan-Seared Duck Breast Magret neatly sliced to show rosy pink meat and crispy scored golden skin drizzled with ruby berry reduction; (2) Alsatian Tarte Flambee crisp rectangular blistered flatbread spread with white creme fraiche, sliced onions, and smoky golden bacon lardons; (3) French Salad Nicoise composed platter of seared pink tuna slices, halved boiled eggs, green beans, cherry tomatoes, potatoes, and black olives; (4) French Croque Madame golden bubbling cheese-gratinated toasted ham sandwich crowned with a glistening sunny-side-up fried egg; (5) French Pan-Seared Golden Foie Gras slice perched on toasted brioche accompanied by halved purple-ruby caramelized fresh figs.
Row 3: (1) Italian Pillowy Square Ravioli tossed in rich red tomato-meat ragu sauce topped with grated parmesan snow and a bright green basil leaf; (2) Italian Osso Buco braised cross-cut veal shank gleaming with rich brown gravy and bright lemon-parsley gremolata resting over golden saffron risotto; (3) Italian Pasta al Pesto Genovese coated in vibrant emerald basil pesto sauce topped with toasted pine nuts, shaved parmesan, and cherry tomatoes; (4) Italian Spaghetti alle Vongole twirled golden pasta studded with open clams in glossy garlic-wine sauce, red chili flakes, and chopped parsley; (5) Italian Prosciutto e Melone bright orange cantaloupe wedges draped in delicate rosy ribbons of cured ham with fresh mint.
Row 4: (1) Italian Caprese Salad alternating overlapping slices of ruby red heirloom tomato, creamy white mozzarella, emerald basil leaves, and dark balsamic drizzle; (2) Three golden breaded Sicilian Arancini rice balls with one cut open showing saffron rice, red ragu, green peas, and melted mozzarella; (3) Italian Eggplant Parmigiana bubbling square portion of layered fried eggplant, crimson marinara, melted golden-brown cheese, and fresh basil; (4) Italian Gnocchi alla Sorrentina ridged pillowy potato dumplings baked in a small terracotta dish with bright red tomato sauce, melted mozzarella, and basil; (5) Wood-fired Italian Pizza with blistered golden crust topped with tomato sauce, rosy prosciutto slices, vibrant green arugula, and parmesan shavings.
Row 5: (1) Thick-Cut Charcoal-Grilled Florentine T-Bone Steak sliced to show seared crust and rosy juicy center with rosemary sprig and lemon on a wood board; (2) Italian Creamy Wild Mushroom Risotto garnished with golden seared porcini slices, dark shaved black truffle coins, and chopped thyme; (3) Three diagonally sliced toasted rustic bread pieces piled high with glistening diced ruby tomatoes, garlic, and emerald basil ribbons; (4) Paper cone and plate of crispy golden Italian Fritto Misto fried calamari rings and whole shrimp served with fresh yellow lemon wedges; (5) Venetian Glossy Charcoal-Black Squid Ink Spaghetti twirled neatly and crowned with bright coral prawns, red cherry tomatoes, and green parsley.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 马赛藏红花海鲜汤、2. 普罗旺斯螺旋炖杂蔬、3. 法式红酒焖公鸡、4. 法式奶油白汁炖小牛、5. 法式蒜香黄油焗蜗牛
- **第 2 行**：6. 法式香煎莓果鸭胸、7. 阿尔萨斯火焰薄饼、8. 法式尼斯吞拿鱼沙拉、9. 法式流心蛋奶酪吐司、10. 法式香煎鹅肝配无花果
- **第 3 行**：11. 意式肉酱手工四角饺、12. 米兰红酒炖牛膝、13. 热那亚罗勒青酱意面、14. 意式白葡萄酒蛤蜊面、15. 意式帕尔马火腿蜜瓜
- **第 4 行**：16. 意式水牛芝士番茄沙拉、17. 西西里芝士炸烩饭球、18. 意式帕尔马焗茄子煲、19. 意式番茄芝士土豆团子、20. 意式火腿芝麻菜披萨
- **第 5 行**：21. 佛罗伦萨厚切T骨牛排、22. 意式黑松露菌菇烩饭、23. 意式番茄罗勒烤面包片、24. 意式金黄炸海鲜拼盘、25. 威尼斯墨鱼汁海鲜面

</details>

---

## Sheet 07：西班牙、葡萄牙与地中海风味（`1251–1275`，保存为 `sheet_07.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of Spanish, Portuguese & Mediterranean Classics on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Spanish Seafood Paella golden saffron rice in a shallow dark two-handled paella pan crowned with whole red prawns, black mussels, green peas, and lemon; (2) Spanish Tortilla de Patatas thick golden round potato-and-egg omelette with one neat wedge cut out showing layered potatoes; (3) Spanish Gambas al Ajillo plump bright coral prawns sizzling in golden garlic-chili olive oil inside a shallow terracotta cazuela dish; (4) Spanish Gazpacho smooth vibrant coral-red chilled tomato soup in a white bowl topped with diced cucumber, red pepper, golden croutons, and olive oil; (5) Spanish Jamon Iberico fan of translucent ruby marbled cured ham slices arranged gracefully on a cream plate with crisp golden breadsticks.
Row 2: (1) Spanish Patatas Bravas crispy golden fried potato cubes drizzled with smoky crimson brava sauce and creamy white garlic aioli with toothpicks; (2) Five plump golden-breaded Spanish Croquetas de Jamon stacked neatly with one halved showing creamy ivory ham bechamel center; (3) Galician Pulpo a la Gallega tender sliced octopus medallions over boiled potato rounds dusted with bright red paprika and olive oil on a round wooden plate; (4) Spanish Rabo de Toro glossy mahogany red-wine braised oxtail chunks with glazed carrots and golden potato cubes in a terracotta bowl; (5) Basque Piquillo Peppers three glossy roasted ruby red peppers stuffed with creamy cod filling drenched in velvety coral pepper sauce.
Row 3: (1) Three charred silver-gold Portuguese Grilled Sardines served with golden boiled baby potatoes, roasted red & green bell peppers, and lemon; (2) Portuguese Arroz de Marisco soupy tomato-herb seafood rice brimming with crab claws, prawns, and clams in a rustic terracotta pot with cilantro; (3) Porto Francesinha tall melted-cheese covered stacked steak sandwich bathed in glossy amber beer-tomato sauce topped with a fried egg and fries; (4) Five golden crisp oval Portuguese Pasteis de Bacalhau salt-cod and potato fritters garnished with fresh green parsley and lemon wedges; (5) Portuguese Caldo Verde velvety pale potato soup swirled with bright green shredded kale ribbons, two crimson chorizo slices, and golden olive oil.
Row 4: (1) Two golden-charred Greek Chicken Souvlaki skewers served over warm blistered pita bread with creamy white tzatziki dip, tomato, and lemon; (2) Greek Village Salad chunks of ruby tomato, crisp green cucumber, red onion rings, purple kalamata olives crowned with a thick white feta cheese slab; (3) Three flaky golden triangular Greek Spanakopita phyllo pastries with one peeking emerald spinach and white feta filling; (4) Neat concentric ring of glossy olive-green Greek Dolmades herb-rice stuffed grape leaves garnished with bright yellow lemon wedges and dill; (5) Chargrilled Greek Octopus tentacle curling gracefully on a white plate with olive oil, oregano, capers, and grilled lemon half.
Row 5: (1) Moroccan Chicken Tagine golden saffron-braised chicken thighs with preserved yellow lemon wedges, green olives, and almonds in an open terracotta tagine base; (2) Moroccan Couscous fluffy golden semolina mound crowned with braised lamb, orange pumpkin, carrots, zucchini, and chickpeas in a wide clay platter; (3) Moroccan Pastilla round golden flaky phyllo pie topped with snow-white powdered sugar, crisp cinnamon lattice lines, and toasted sliced almonds; (4) Tunisian Brik large crisp golden-brown triangular fried pastry folded over tuna, parsley, and egg served with bright lemon wedges; (5) Maltese Stuffat tal-Fenek rich crimson tomato and red wine stew with braised meat, golden potatoes, carrots, and green peas in a warm clay dish.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 瓦伦西亚海鲜铁锅饭、2. 西班牙厚切土豆蛋饼、3. 西班牙蒜香橄榄油虾煲、4. 安达卢西亚番茄冷汤、5. 伊比利亚橡果火腿拼盘
- **第 2 行**：6. 西班牙辣酱炸土豆块、7. 西班牙火腿奶油脆丸、8. 加利西亚红椒章鱼盘、9. 西班牙红酒慢炖牛尾、10. 巴斯克鳕鱼酿红椒
- **第 3 行**：11. 葡萄牙炭烤沙丁鱼、12. 葡萄牙海鲜番茄炖饭、13. 波尔图熔岩肉酱三明治、14. 葡萄牙马介休炸鱼饼、15. 葡萄牙羽衣甘蓝腊肠汤
- **第 4 行**：16. 希腊炭烤鸡肉串配饼、17. 希腊菲达芝士田园沙拉、18. 希腊菠菜菲达酥皮派、19. 希腊葡萄叶糯米卷、20. 地中海炭烤章鱼触手
- **第 5 行**：21. 摩洛哥塔吉锅柠檬炖鸡、22. 摩洛哥七蔬羊肉小米饭、23. 摩洛哥肉桂杏仁鸽肉酥、24. 突尼斯脆炸鸡蛋吞拿饺、25. 马耳他红酒慢炖兔肉

</details>

---

## Sheet 08：德国、中东欧、北欧与英伦风味（`1276–1300`，保存为 `sheet_08.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of German, Eastern European, Nordic & British Classics on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Two plump ivory Bavarian Weisswurst sausages beside a glossy dark brown salted Bavarian pretzel and a tiny pot of amber sweet mustard; (2) Berlin Currywurst sliced seared sausage smothered in spiced crimson curry ketchup dusted with golden curry powder beside crispy fries in a paper tray; (3) Austrian Wiener Schnitzel huge rippled golden-crisp breaded cutlet garnished with a lemon wedge, parsley, and tiny dish of ruby lingonberry jam; (4) German Kasespatzle creamy golden melted-cheese egg noodles piled with crisp mahogany caramelized fried onions and chopped green chives in a cast-iron pan; (5) Two blistered golden-brown grilled German Bratwurst sausages nested beside warm golden sauerkraut, creamy mashed potatoes, and brown mustard.
Row 2: (1) Hungarian Goulash rich brick-red paprika beef and potato stew garnished with parsley in a rustic dark enamel cauldron pot; (2) Czech Roast Duck crispy amber duck quarter served with sweet braised purple-red cabbage and overlapping slices of pale bread dumplings; (3) Polish Zurek velvety creamy sour rye soup in a warm terracotta bowl filled with sliced white kielbasa sausage, halved boiled egg, and marjoram; (4) Two plump Polish Golabki tender braised green cabbage rolls drenched in bright red tomato dill sauce on an oval plate; (5) Crispy golden breaded Chicken Kiev cutlet sliced open to reveal bright emerald garlic-herb butter flowing out beside mashed potatoes.
Row 3: (1) Georgian Adjarian Khachapuri golden baked boat-shaped bread filled with bubbling melted white sulguni cheese, a glossy raw egg yolk, and melting butter; (2) Five plump pleated Georgian Khinkali twisted-top soup dumplings dusted with cracked black pepper on a ceramic plate; (3) Russian Beef Stroganoff tender seared beef strips and golden mushrooms folded in velvety ivory sour-cream gravy beside rice and green parsley; (4) Neat stack of golden Russian Blini crepes crowned with a dollop of white sour cream, glistening ruby-orange red caviar pearls, and fresh dill; (5) Tall slice of Russian Medovik showing ten delicate thin amber honey-cake layers alternating with ivory sour-cream frosting dusted with golden crumbs.
Row 4: (1) Swedish Kottbullar glossy browned meatballs swimming in creamy gravy beside fluffy mashed potatoes, bright ruby lingonberry jam, and pickled cucumber; (2) Crisp-skinned golden coral Norwegian Salmon fillet draped in pale dill cream sauce alongside buttered baby potatoes and lemon; (3) Danish Smorrebrod dense dark rye bread piled high with rosy baby shrimp, sliced boiled egg, creamy mayo, lemon twist, and feathery green dill; (4) Finnish Lohikeitto creamy white broth bowl brimming with pink salmon chunks, golden potato cubes, orange carrots, and generous fresh green dill; (5) Swedish Prinsesstarta iconic dome-shaped pastel-green marzipan cake dusted with powdered sugar and crowned with a delicate pink marzipan rose.
Row 5: (1) British Sunday Roast sliced rosy roast beef with a tall puffed golden Yorkshire pudding, roasted potatoes, carrots, green peas, and glossy brown gravy; (2) British Cornish Pasty plump golden baked half-moon pastry with thick rope-crimped edge and flaky golden crust; (3) Crispy golden breaded Scotch Egg cut cleanly in half revealing juicy golden-orange runny yolk wrapped in savory sausage meat with mustard; (4) Irish Stout Lamb Stew rich glossy dark mahogany braised lamb with tender orange carrots, pearl onions, herbs, and mashed potatoes in a warm clay bowl; (5) Belgian Moules-Frites classic black two-handled enamel pot overflowing with glossy steamed black-and-orange mussels and parsley beside golden fries.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 巴伐利亚白肠配碱水结、2. 柏林咖喱番茄香肠薯条、3. 维也纳黄金炸小牛排、4. 德国焦糖洋葱芝士面疙瘩、5. 纽伦堡烤肠配酸菜土豆泥
- **第 2 行**：6. 匈牙利红椒炖牛肉汤、7. 布拉格烤鸭配红甘蓝馒头、8. 波兰酸麦香肠蛋汤、9. 波兰番茄高丽菜肉卷、10. 基辅爆浆黄油鸡肉卷
- **第 3 行**：11. 格鲁吉亚船形芝士流心饼、12. 格鲁吉亚爆汁手捏大包子、13. 俄式酸奶油焖牛肉条、14. 俄式红鱼子酱薄饼、15. 俄式焦糖蜂蜜千层蛋糕
- **第 4 行**：16. 瑞典奶油肉丸配越橘酱、17. 挪威香煎三文鱼配莳萝、18. 丹麦开放式鲜虾黑麦三明治、19. 芬兰奶油三文鱼浓汤、20. 瑞典抹茶绿公主蛋糕
- **第 5 行**：21. 英式约克郡布丁烤牛肉、22. 康沃尔黄金牛肉酥皮派、23. 苏格兰金黄炸溏心肉蛋、24. 爱尔兰黑啤慢炖羊肉、25. 比利时白葡青口贝配薯条

</details>

---

## Sheet 09：北美经典料理与街头风味（`1301–1325`，保存为 `sheet_09.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of North American Classics, BBQ & Regional Favorites on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Texas BBQ Smoked Beef Brisket thick bark-rimmed tender slices with pink smoke ring on butcher paper alongside green pickles and toasted white bread; (2) Louisiana Jambalaya vibrant spiced orange-red rice brimming with plump pink shrimp, sliced browned andouille sausage, chicken, and green bell pepper; (3) Louisiana Gumbo rich dark mahogany roux stew with shrimp, sausage slices, and green okra rings framing a neat white rice mound in a cream bowl; (4) Golden crisp Belgian waffle topped with two crunchy buttermilk fried chicken tenders, melting square butter pat, and glossy amber maple syrup; (5) Philly Cheesesteak crusty split hoagie roll overflowing with seared shaved steak, caramelized onions, green peppers, and molten golden cheese sauce.
Row 2: (1) New York Deli Pastrami on Rye sky-high stacked rosy peppered smoked beef between seeded rye slices with yellow mustard and a crisp green dill pickle; (2) Tall thick-crusted golden slice of Chicago Deep-Dish Pizza overflowing with chunky crimson marinara, melted stretchy mozzarella, and parmesan; (3) Hawaiian Poke Bowl sushi rice topped cleanly with glossy cubed ruby ahi tuna, bright green avocado slices, edamame beans, radish, and sesame; (4) Hawaiian Loco Moco white rice mound topped with a seared beef patty, glossy brown mushroom gravy, sunny-side-up egg, and chopped green onions; (5) Two thick pan-seared golden-brown Maryland Crab Cakes garnished with lemon wedge, green parsley, and a ramekin of creamy coral remoulade.
Row 3: (1) Toasted sesame bagel sliced open and stacked with snowy cream cheese, silky coral smoked salmon, red onion rings, capers, and fresh dill; (2) Rich brick-red Texas Chili Con Carne beef and kidney bean stew topped with shredded golden cheddar, white sour cream dollop, and sliced green jalapeno; (3) Two diagonally cut golden-toasted Grilled Cheese halves oozing melted cheddar beside a warm mug of velvety bright red tomato basil soup; (4) Toasted brioche bun stuffed generously with glossy mahogany BBQ pulled pork and crisp creamy green-and-purple coleslaw; (5) Classic New York Street Hot Dog in a warm golden bun piled with tangled yellow sauerkraut, red onion sauce, and zigzag yellow mustard.
Row 4: (1) Classic Cobb Salad neat parallel rows of grilled chicken, crisp bacon, halved boiled egg, bright green avocado, red tomato, and crumbled cheese over romaine; (2) Three pillowy square golden New Orleans Beignets buried under a generous snowdrift of white powdered sugar on a cream plate; (3) Two flaky split golden buttermilk biscuits smothered in creamy ivory black-pepper sausage gravy on a ceramic dish; (4) Glossy amber maple-glazed roasted coral salmon fillet resting on a charred cedar wood plank garnished with lemon slices and green rosemary; (5) Golden flaky lattice-topped Quebec Tourtiere pie with one wedge removed showing savory spiced minced pork and beef filling.
Row 5: (1) Long flat oval golden-fried Canadian BeaverTail pastry coated generously in sparkling cinnamon sugar with a fresh yellow lemon wedge; (2) Three neat square Canadian Nanaimo Bars displaying dark chocolate wafer base, pale yellow custard middle, and glossy dark chocolate top; (3) Golden lattice-crust slice of warm cinnamon-apple pie crowned with a melting scoop of creamy vanilla ice cream and caramel drizzle; (4) Creamy pale lime-green Key Lime Pie slice in golden graham cracker crust topped with whipped cream rosettes and fresh green lime slices; (5) Two golden graham cracker squares sandwiching a plump toasted golden-brown marshmallow and oozing glossy dark milk chocolate.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 德州果木熏烤牛胸肉、2. 新奥尔良海鲜什锦饭、3. 新奥尔良秋葵海鲜浓汤、4. 南方酪乳炸鸡配华夫、5. 费城熔岩芝士牛肉堡
- **第 2 行**：6. 纽约熏牛肉黑麦厚三明治、7. 芝加哥深盘厚芝士披萨、8. 夏威夷三文鱼牛油果波奇碗、9. 夏威夷肉汁汉堡蛋盖饭、10. 马里兰黄金蟹肉饼
- **第 3 行**：11. 纽约熏三文鱼芝士贝果、12. 德州辣肉酱芝士豆煲、13. 熔岩烤芝士三明治配番茄汤、14. 南方手撕烟熏猪肉堡、15. 纽约酸菜芥末烟熏热狗
- **第 4 行**：16. 美式培根牛油果科布沙拉、17. 新奥尔良糖霜贝奈特饼、18. 美式奶油肉汁咸饼干、19. 加拿大枫糖烤三文鱼、20. 魁北克格纹香料肉派
- **第 5 行**：21. 加拿大肉桂海狸尾酥饼、22. 加拿大纳奈莫三层方糕、23. 美式格纹焦糖苹果派、24. 佛罗里达青柠蛋白霜派、25. 美式烤棉花糖巧克力饼

</details>

---

## Sheet 10：拉丁美洲、加勒比与非洲大洋洲风味（`1326–1350`，保存为 `sheet_10.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of Latin American, Caribbean, African & Oceanian Dishes on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Three soft corn street Tacos al Pastor loaded with charred crimson-marinated pork, golden pineapple chunks, white onion, cilantro, and lime wedge; (2) Chunky bright green guacamole studded with ruby tomato and red onion inside a dark stone molcajete bowl ringed by golden triangular tortilla chips; (3) Three rolled corn tortillas smothered in deep red chili sauce topped with snowy crumbled queso fresco, white crema drizzle, and cilantro; (4) Puffy golden egg-battered roasted green poblano pepper stuffed with melted cheese resting in smooth red tomato salsa; (5) Mexican Pozole Rojo rich red chili-hominy pork stew topped with shredded green cabbage, crisp pink-edged radish coins, and lime.
Row 2: (1) Moist golden sponge cake slice sitting in glossy sweet milk topped with billowy white whipped cream, cinnamon dust, and a bright red cherry; (2) Brazilian Feijoada rich dark black-bean and sausage stew in a terracotta pot accompanied by white rice, toasted golden farofa, and fresh orange slices; (3) Brazilian Churrasco C-shaped seared beef picanha slices threaded on a metal skewer with crisp golden fat cap and coarse sea salt; (4) Four golden-brown teardrop-shaped Brazilian Coxinha breaded chicken croquettes with one halved showing seasoned shredded chicken filling; (5) Thick charcoal-grilled Argentine beef steak sliced on a rustic wood board topped generously with vibrant emerald herb chimichurri sauce.
Row 3: (1) Three round tender shortbread Alfajores sandwiched with thick amber dulce de leche caramel rolled in snowy shredded coconut; (2) Peruvian Lomo Saltado glossy soy-seared beef strips tossed with purple onion wedges, red tomatoes, and golden French fries beside white rice; (3) Golden charred round Colombian corn Arepa split open and generously stuffed with shredded beef, melted white cheese, and bright green avocado; (4) Charred mahogany-spiced Jamaican Jerk Chicken quarters served alongside red-bean coconut rice, caramelized golden fried plantains, and lime; (5) Cuban Ropa Vieja tender shredded beef simmered with red and green bell peppers in tomato sauce beside black beans, rice, and sweet fried plantains.
Row 4: (1) Large round spongy tan Ethiopian Injera flatbread dotted with colorful mounds of crimson beef stew, yellow split peas, emerald greens, and spiced lentils; (2) Vibrant smoky orange-red West African Jollof Rice mound served alongside glazed roast chicken drumstick and caramelized golden fried plantains; (3) Charred peanut-spice crusted Nigerian Suya beef skewers resting on paper with crisp red onion rings, fresh tomato wedges, and cabbage; (4) Square serving of spiced minced meat South African Bobotie crowned with a golden baked egg custard crust and bay leaf beside yellow raisin rice; (5) Hollowed golden quarter-loaf of crusty bread brimming with rich brick-red spiced lamb-and-potato curry topped with its bread lid and carrot salad.
Row 5: (1) Round flaky golden-brown Australian baked beef pie crowned with a classic bright red squiggle of tomato sauce; (2) Three neat sponge cake cubes dipped in glossy dark chocolate and coated evenly in snowy white shredded coconut with one split showing jam cream; (3) Crisp snow-white baked meringue Pavlova nest piled with whipped cream, bright green kiwi slices, ruby strawberries, and golden passionfruit; (4) Rustic toasted sourdough slice piled with vibrant smashed green avocado, a glossy poached egg, crumbled white feta, and red chili flakes; (5) Plump golden-garlicky shell-on Hawaiian Butter Shrimp lined beside two neat scoops of white rice, green salad, and a bright lemon wedge.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 墨西哥凤梨烤肉塔可、2. 墨西哥石臼牛油果酱、3. 墨西哥红椒酱烤玉米卷、4. 墨西哥奶酪酿青椒、5. 墨西哥红汤玉米炖肉
- **第 2 行**：6. 墨西哥焦糖三奶蛋糕、7. 巴西黑豆慢炖肉铁锅、8. 巴西炭烤牛臀肉串、9. 巴西金黄炸鸡肉水滴饺、10. 阿根廷青酱炭烤牛排
- **第 3 行**：11. 阿根廷焦糖牛奶夹心饼、12. 秘鲁爆炒牛肉薯条饭、13. 哥伦比亚芝士牛油果玉米饼、14. 牙买加香料炭烤鸡饭、15. 古巴番茄手撕牛肉饭
- **第 4 行**：16. 埃塞俄比亚酸饼拼盘、17. 西非番茄香料红米饭、18. 尼日利亚花生香料烤肉串、19. 南非蛋奶焗咖喱肉末、20. 南非咖喱掏心面包盅
- **第 5 行**：21. 澳大利亚番茄酱肉馅派、22. 澳大利亚椰丝巧克力方块、23. 新西兰鲜果蛋白霜蛋糕、24. 澳式流心蛋牛油果吐司、25. 夏威夷蒜香黄油大虾饭

</details>

---

## Sheet 11：欧洲经典烘焙、酥点与下午茶名点（`1351–1375`，保存为 `sheet_11.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of Classic European Bakery & Patisserie Classics on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Golden caramelized Breton Kouign-Amann pastry showing crisp glossy sugar-glazed layered folded crust on a small ceramic dish; (2) Two flaky golden rectangular French Pain au Chocolat laminated pastries revealing two rich dark chocolate batons peeking at the ends; (3) Golden tart slice displaying fanned poached pale ivory pear slices baked into toasted almond cream with glossy apricot glaze; (4) Warm wedge of French Tarte Tatin glistening deeply caramelized amber-brown baked apple halves over crisp puff pastry with cream dollop; (5) Wheel-shaped French Paris-Brest choux pastry ring piped generously with velvety tan hazelnut praline cream and studded with toasted sliced almonds.
Row 2: (1) Four plump golden scalloped shell-shaped French Madeleines lightly dusted with powdered sugar on a white plate; (2) Three neat golden-brown rectangular ingot-shaped French Financier almond cakes topped with toasted sliced almonds and a raspberry; (3) Ornate French Saint-Honore pastry ringed with amber caramel-dipped mini cream puffs surrounding fluted white chantilly cream swirls; (4) French Yule Log Buche de Noel textured dark chocolate bark rolled cake dusted with powdered snow and tiny white meringue mushrooms and holly berries; (5) Round shiny golden-brown French Galette des Rois puff pastry pie etched with swirling curved sun rays and scalloped rim.
Row 3: (1) Tall domed golden-brown Italian Panettone brioche in brown paper collar with one triangular slice cut revealing buttery yellow crumb and candied fruit; (2) Silky domed ivory Italian Panna Cotta pudding crowned with glossy crimson raspberry coulis sauce, fresh berries, and a mint leaf; (3) Clear low glass cradling a round creamy vanilla gelato scoop drenched in rich dark amber espresso with golden crema; (4) Five diagonal crisp golden Italian Cantucci almond biscotti slices half-dipped in glossy dark chocolate stacked neatly; (5) Round golden Spanish Tarta de Santiago dusted in snow-white powdered sugar leaving a crisp stenciled cross silhouette in the center.
Row 4: (1) Clean triangular slice of glossy dark-chocolate-glazed Austrian Sachertorte revealing thin amber apricot jam ribbon beside a dollop of white whipped cream; (2) German Baumkuchen sliced golden tree-ring layered cylinder cake partially coated in smooth dark chocolate glaze; (3) Snowy powdered-sugar-coated oval German Stollen loaf with two front slices revealing buttery crumb studded with colorful candied fruit and marzipan; (4) Hollow golden-brown spiral cylinder Hungarian Kurtoskalacs chimney cake encrusted with sparkling caramelized cinnamon sugar and chopped walnuts; (5) Golden shortcrust Swiss Walnut Tart wedge cut cleanly to reveal thick glossy amber honey-caramel packed with toasted walnut halves.
Row 5: (1) Two-layer golden British Victoria Sponge cake filled generously with ruby strawberry jam and white whipped cream dusted with sugar on top; (2) Warm dark mahogany date sponge pudding drenched in glistening glossy amber toffee sauce crowned with a creamy vanilla scoop; (3) Decadent slice of Banoffee Pie showing biscuit crust, thick amber dulce de leche caramel, fresh yellow banana coins, whipped cream, and chocolate shavings; (4) Two crisp golden clam-shell-shaped Neapolitan Sfogliatella pastries with dozens of razor-thin layered ridges dusted with powdered sugar; (5) Small stack of thin crisp golden diamond-patterned Dutch Stroopwafel cookies with amber caramel oozing gently at the edges.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 布列塔尼焦糖黄油酥、2. 法式脆皮巧克力卷酥、3. 法式香梨杏仁挞、4. 法式焦糖翻转苹果挞、5. 法式车轮榛子泡芙
- **第 2 行**：6. 法式贝壳黄油玛德琳、7. 法式杏仁金砖费南雪、8. 法式焦糖泡芙圣奥诺雷、9. 法式圣诞树干巧克力卷、10. 法式国王杏仁千层饼
- **第 3 行**：11. 意式圣诞干果大面包、12. 意式莓果香草奶冻、13. 意式浓缩咖啡阿芙佳朵、14. 意式杏仁脆饼干、15. 西班牙圣地亚哥杏仁蛋糕
- **第 4 行**：16. 维也纳萨赫巧克力蛋糕、17. 德国年轮树干蛋糕、18. 德国糖粉干果圣诞面包、19. 匈牙利炭烤焦糖烟囱卷、20. 瑞士焦糖核桃恩加丁派
- **第 5 行**：21. 英式维多利亚草莓蛋糕、22. 英式太妃焦糖布丁、23. 英式香蕉太妃奶油派、24. 那不勒斯贝壳千层酥、25. 荷兰焦糖夹心煎饼

</details>

---

## Sheet 12：亚洲与世界人气甜品、饮品与潮流甜点（`1376–1400`，保存为 `sheet_12.png`）

```text
Generate a single exact 1:1 square image: a clean 5x5 grid sprite sheet (5 columns by 5 rows, 25 equally spaced food dishes) of Asian Desserts, Cafe Drinks & Global Sweets on a completely uniform, flat, solid slate-blue background (#4A6B8A).

CRITICAL VISUAL & LAYOUT RULES:
- Style: Semi-realistic, appetizing food illustrations in a natural 3/4 elevated view (matching Google Noto Emoji & Iconito Food aesthetic).
- STRICTLY LINELESS: zero black outlines, zero dark ink strokes, zero comic contours.
- Clean flat-shaded / soft volumetric color blocks with crisp glossy highlights and cohesive color palettes (ideal for 14-color pixel art quantization).
- Background MUST be 100% uniform flat solid #4A6B8A slate-blue with ZERO gradients, ZERO vignette, ZERO texture, ZERO grid lines, ZERO borders, ZERO text, ZERO numbers, ZERO labels, ZERO watermarks, ZERO circular badges, and ZERO cute faces/eyes.
- IMPORTANT CONTAINER COLOR RULE: Do NOT use blue plates, blue bowls, or blue cups anywhere — use warm white, cream, terracotta, dark brown clay, natural wood, bamboo, dark cast iron, copper, or parchment so every dish separates cleanly from the #4A6B8A background.
- Center each of the 25 dishes cleanly inside its invisible 5x5 grid cell with generous empty #4A6B8A margin around every single item so no dish touches neighbors or outer edges.

Exact 25 dishes in 5x5 layout (left-to-right, top-to-bottom):
Row 1: (1) Ceramic bowl of Taiwanese dessert filled with dark glossy grass jelly, plump golden sweet-potato and lavender taro balls, red beans, and cream; (2) Tall fluffy golden-topped rectangular block of Taiwanese Castella sponge cake with one thick tender yellow slice resting beside it; (3) Two snow-white coconut-dusted Hong Kong Mango Mochi balls with one halved revealing a juicy bright golden-orange mango cube center; (4) Smooth ivory Cantonese Ginger Milk Curd pudding in a warm ceramic bowl with a small ceramic spoon resting gracefully on top of its set surface; (5) Velvety white Beijing Imperial Milk Curd in a cream bowl topped with glistening golden sweet osmanthus blossom syrup and chopped almonds.
Row 2: (1) Neat triangular slice of Japanese Matcha Mille-Crepe showing delicate alternating green crepe and ivory cream layers dusted with emerald matcha powder; (2) Neatly arranged grid of velvety cocoa-dusted dark brown Japanese Nama Chocolate ganache squares inside a tidy open cream paper box with tiny pick; (3) Halved roasted purple-skin Japanese sweet potato crowned with a glossy amber torched caramelized custard crust; (4) Round domed golden Japanese Melonpan sweet bun with iconic crisp diamond-scored cookie crust sparkling with coarse sugar; (5) Tall clear retro glass of sparkling emerald-green Japanese Melon Soda topped with a round vanilla ice cream scoop, red maraschino cherry, and straw.
Row 3: (1) Thick golden toasted bread squares stuffed with chewy rice cake, generously dusted in warm golden soybean powder, sliced almonds, and honey drizzle; (2) Clear glass of iced milk crowned with billowy caramel-brown whipped Dalgona coffee foam and golden crunchy honeycomb candy chunks; (3) Three glossy amber flower-shaped Korean Yakgwa honey-glazed fried cookies topped with tiny pine nuts on a small dish; (4) Three neat diamond slices of glossy emerald-green and creamy-white striped Thai Pandan steamed layer cake garnished with toasted sesame; (5) Ceramic bowl of creamy white Thai coconut milk filled with glowing translucent ruby-red water chestnut rubies and golden jackfruit strips.
Row 4: (1) Tall airy slice of vibrant jade-green Singaporean Pandan Chiffon sponge cake with lightly browned outer crust on a white plate; (2) Three neat rectangular slices of glossy pastel striped Malaysian Nyonya Kueh Lapis layered with pink, yellow, white, and pandan green; (3) Tall clear parfait glass layered with colorful sweet beans, jellies, shaved ice, caramel flan slice, and a vibrant purple ube ice cream scoop; (4) Clear glass of dark Vietnamese iced coffee over a distinct white condensed-milk bottom layer topped with a classic stainless metal phin drip filter; (5) Clear tulip glass of thick velvety golden-orange Indian Mango Lassi garnished with green crushed pistachios and red saffron threads.
Row 5: (1) Mound of crispy golden spherical Arabian Luqaimat sweet dough balls drizzled heavily with amber date syrup and toasted white sesame seeds; (2) Small paper dessert cup overflowing with velvety pastel-green pistachio and ruby raspberry gelato scoops garnished with a crisp rolled wafer stick; (3) Golden puffed baked French Clafoutis custard cake studded with plump dark ruby cherries dusted with powdered sugar in a small ceramic skillet; (4) Tall smooth ivory slice of New York Cheesecake on golden graham crust topped with glossy dark purple blueberry compote and whole berries; (5) Warm dark chocolate souffle cake dusted with powdered sugar gently cracked open to spill glossy molten chocolate lava beside a bright green mint leaf.
```

<details><summary>查看本组 25 道中文对照表（5×5 顺序）</summary>

- **第 1 行**：1. 台湾九份芋圆仙草冰、2. 台湾古早味海绵蛋糕、3. 港式鲜芒糯米糍、4. 广式传统姜撞奶、5. 老北京桂花宫廷奶酪
- **第 2 行**：6. 宇治抹茶千层蛋糕、7. 北海道生巧可可方块、8. 日式焦糖烤红薯布丁、9. 日式脆皮蜜瓜菠萝包、10. 日式昭和蜜瓜冰淇淋苏打
- **第 3 行**：11. 韩式黄豆粉麻薯厚吐司、12. 韩式焦糖脆片奶盖拿铁、13. 韩式传统蜂蜜药果、14. 泰式斑兰椰丝千层糕、15. 泰式红宝石椰奶冰
- **第 4 行**：16. 新加坡斑兰绿戚风蛋糕、17. 马来娘惹彩虹九层糕、18. 菲律宾紫薯冰淇淋刨冰、19. 越南炼乳滴漏冰咖啡、20. 印度藏红花芒果酸奶昔
- **第 5 行**：21. 阿拉伯蜂蜜芝麻甜球、22. 意式开心果树莓双球冰激凌、23. 法式樱桃焦糖蛋奶布丁、24. 纽约蓝莓酱芝士蛋糕、25. 法式巧克力熔岩爆浆蛋糕

</details>
