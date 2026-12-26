# JPPVP サイト設計

## 概要

ユーザー提供のPVPBattles-Home.zipを土台にした、日本のMinecraft PvPコミュニティ「JPPVP」の紹介サイト。GitHub Pages向けの静的1ページ構成とする。

## デザイン

ネイビーと濃紺の背景にブルー・シアンのアクセントを用い、競技PvPの雰囲気を表す。ユーザー提供のJPPVPロゴをヘッダーとfaviconに表示し、Kitカードにはユーザー提供のKitアイコン8枚を使う。Discord案内にはユーザー提供のDiscordロゴを表示する。英語テキストにはユーザー提供のMinecraftフォント、日本語本文にはUnifont JPを使う。

## 内容と実装

案内は日本語を中心とし、コミュニティ概要、Sword・Axe・DiaPot・NethOP・SMP・UHC・Mace・Vanillaの各Kit、Discord、サーバー準備状況を含む。Server欄にはStatus: Offline、Region: Tokyo, Japanを表示する。TierListは掲載しない。ユーザー未提示の接続先IPは記載しない。HTML、CSS、軽量JavaScriptと画像ファイルで実装し、リポジトリルートからGitHub Pagesで配信する。

右上のメインナビゲーションは「Home | Support」とし、Homeはページ上部、SupportはDiscord案内に対応する。現状は同一ページ内をスクロール移動し、クリック時にURLのフラグメントを残さない。既存のフラグメント付きURLからのアクセスも、対象箇所を保ったままフラグメントを除去する。リンク先の指定をHTMLの`data-scroll-target`属性に分離し、将来別ページを作るとき各項目のhrefをページURLへ差し替えやすくする。
