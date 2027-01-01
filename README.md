# Casual Games · 休闲小游戏

Eight small browser games. Each is one self-contained HTML file with no build step: open it and play. 每个游戏都是一个 HTML 文件，直接打开就能玩。

**Play / 在线玩: https://yangsong0626.github.io/casual-games/**

## 中文

| 游戏 | 玩法 |
|---|---|
| [虫虫点菜](menu.html) | 画出虫虫的路线，按菜单顺序吃光一桌菜 |
| [一窗光](light.html) | 摆玻璃片，填满一行或一列就点亮背后的彩窗 |
| [谁是狐狸](fox.html) | 每日推理：人说真话，狐狸说假话 |
| [举爪招财](lucky.html) | 你是柜台上的招财猫：一只爪子招客，一只爪子收钱，别把耗子招进来 |
| [熊猫叠叠乐](panda.html) | 把软乎乎的熊猫往木架上叠，睡着的才算高度；每天一组，人人一样 |

## English

| Game | How it plays |
|---|---|
| [Doubleheader](en/doubleheader.html) | Daily word puzzle: couple ten cars into two chains of compound words |
| [Good Nose](en/good-nose.html) | Daily logic puzzle: dogs point at buried bones, and puppies are always off by one |
| [Clear Skies](en/clear-skies.html) | Launch comets in the right order to uncover a constellation |
| [One Paw Up](lucky.html?lang=en) | You are the lucky cat on the counter: one paw calls guests in, the other collects their coins |
| [Panda Pile](panda.html?lang=en) | Stack squishy pandas on a wooden frame; only the sleeping ones count. Same pandas for everyone each day |

## Run and test

```bash
python3 -m http.server 8741
```

```bash
node test.mjs
```

```bash
node menu.test.mjs
```

```bash
node lucky.test.mjs
```

```bash
node panda.test.mjs 20
```

```bash
node en/test.mjs
```

```bash
node en/good-nose.test.mjs yards 0 60
```

```bash
node en/good-nose.test.mjs daily 0 366
```

The tests load each game's own logic and check that generated levels can be solved; `lucky.test.mjs` instead has bots play each night and prints how often they reach the goal, and `panda.test.mjs` has bots of three skill levels play 20 daily piles and checks the physics never breaks. Web fonts come from Google Fonts; offline, the games fall back to system fonts.
