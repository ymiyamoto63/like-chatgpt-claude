import type { Conversation } from '../types';

export const SAMPLE_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    title: '週末の旅行プラン',
    messages: [
      {
        role: 'user',
        content:
          '箱根に1泊2日で行きたいんだけど、おすすめのプラン考えて！温泉と美味しいご飯が食べたい。',
        attachments: [],
      },
      {
        role: 'assistant',
        content:
          'いいですね、箱根！こんなプランはどうでしょう:\n\n1日目: 強羅で彫刻の森美術館 → 露天風呂のある旅館にチェックイン → 会席料理の夕食\n2日目: 大涌谷で黒たまご → 芦ノ湖で遊覧船 → 帰路\n\n温泉は硫黄泉が有名な大涌谷周辺の宿がおすすめです。予約は2〜3週間前だと空きが見つかりやすいですよ。',
        attachments: [],
      },
    ],
  },
  {
    id: 'c2',
    title: 'Reactのuseeffect質問',
    messages: [
      {
        role: 'user',
        content: 'useEffectのクリーンアップ関数って、いつ呼ばれるの？',
        attachments: [],
      },
      {
        role: 'assistant',
        content:
          'クリーンアップ関数は次の2つのタイミングで呼ばれます。\n\n1. 依存配列の値が変わって再実行される直前\n2. コンポーネントがアンマウントされるとき\n\n例えばイベントリスナーの解除やタイマーのクリアに使います:\n\n```js\nuseEffect(() => {\n  const id = setInterval(() => tick(), 1000);\n  return () => clearInterval(id); // クリーンアップ\n}, []);\n```\n\nこれで再レンダリングのたびにタイマーが増殖するのを防げます。',
        attachments: [],
      },
    ],
  },
  {
    id: 'c3',
    title: '離乳食のアイデア',
    messages: [
      {
        role: 'user',
        content:
          '生後7ヶ月の離乳食、そろそろ2回食にしようと思うんだけど、メニュー例ある？',
        attachments: [],
      },
      {
        role: 'assistant',
        content:
          '2回食への移行、いいタイミングですね。例えばこんな組み合わせが人気です:\n\n朝: 10倍がゆ + にんじんペースト + しらす\n昼/夕: 野菜がゆ + 豆腐 + ほうれん草ペースト\n\n新しい食材は1日1種類ずつ、少量から試すと安心です。アレルギー反応がないか、午前中に試すのもおすすめですよ。',
        attachments: [],
      },
    ],
  },
];

export const CANNED_REPLIES: string[] = [
  'なるほど、それは面白い視点ですね。もう少し詳しく教えてもらえますか？',
  'いいアイデアだと思います！具体的にはこんな進め方はどうでしょう:\n\n1. まず現状を整理する\n2. 優先順位をつける\n3. 小さく試してみる\n\n何か気になる点はありますか？',
  '簡単なサンプルコードを書いてみました:\n\n```js\nfunction greet(name) {\n  return `こんにちは、${name}さん！`;\n}\n\nconsole.log(greet("world"));\n```\n\nこれをベースに調整していきましょうか。',
  'それについてはいくつか考え方があります。状況によって最適解が変わるので、もう少し背景を聞かせてください。',
];
