# JPPVP サイト設計

## 概要

ユーザー提供のPVPBattles-Home.zipを土台にした、日本のMinecraft PvPコミュニティ「JPPVP」の紹介サイト。GitHub Pages向けの静的1ページ構成とする。

## デザイン

ネイビーと濃紺の背景にブルー・シアンのアクセントを用い、競技PvPの雰囲気を表す。ユーザー提供のJPPVPロゴをヘッダーとfaviconに表示し、KitカードにはKitIcon.zip内の8画像を使う。英語テキストにはユーザー提供のMinecraftフォント、日本語本文にはユーザー指定フォント（指定待ち）を使う。

## 内容と実装

案内は日本語を中心とし、コミュニティ概要、Sword・Axe・DiaPot・NethOP・SMP・UHC・Mace・Vanillaの各Kit、Discord、サーバー準備中の表示を含む。TierListは掲載しない。ユーザー未提示の接続先IPは記載しない。HTML、CSS、軽量JavaScriptと画像ファイルで実装し、リポジトリルートからGitHub Pagesで配信する。
