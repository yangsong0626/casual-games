# Casual Games · 六个休闲小游戏

Six small browser puzzles. Each is one self-contained HTML file with no build step: open it and play. 每个游戏都是一个 HTML 文件，直接打开就能玩。

**Play / 在线玩: https://yangsong0626.github.io/casual-games/**

## 中文

| 游戏 | 玩法 |
|---|---|
| [虫虫大胃王](caterpillar.html) | 派毛毛虫绕盘子吃同色方块，吃饱变蝴蝶 |
| [一窗光](light.html) | 摆玻璃片，填满一行或一列就点亮背后的彩窗 |
| [谁是狐狸](fox.html) | 每日推理：人说真话，狐狸说假话 |

## English

| Game | How it plays |
|---|---|
| [Doubleheader](en/doubleheader.html) | Daily word puzzle: couple ten cars into two chains of compound words |
| [Long Cats](en/long-cats.html) | Stretch every cat until the floor is covered |
| [Clear Skies](en/clear-skies.html) | Launch comets in the right order to uncover a constellation |

## Run and test

```bash
python3 -m http.server 8741
```

```bash
node test.mjs
```

```bash
node en/test.mjs
```

The tests load each game's own logic and check that generated levels can be solved. Web fonts come from Google Fonts; offline, the games fall back to system fonts.
