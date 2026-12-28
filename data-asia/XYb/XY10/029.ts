import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ブーピッグ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "黒真珠で サイコパワーを 増幅させる。 不思議な ステップで 相手の 心を 操る。" },
	stage: "Stage1",
	evolveFrom: { ja: "バネブー" },

	attacks: [
		{
			name: { ja: "ヘッドウォーキング" },
			cost: ["Psychic"],
			effect: { ja: "相手のトラッシュからたねポケモンを1枚選び、相手のベンチに出す。その後、そのポケモンにダメカンを3個のせる。" },
		},
		{
			name: { ja: "なぐりとばす" },
			damage: 50,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562971,
				tcgplayer: 602913,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562971 },
		},
	],
	rarity: "Common",
	dexId: [326],
}

export default card
