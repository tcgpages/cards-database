import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "エムリットLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "エムリット" },
	level: "X",

	attacks: [
		{
			name: { ja: "いやしのまなざし" },
			cost: [],
			effect: { ja: "自分のベンチポケモン全員から、ダメージカウンターをそれぞれ3個ずつとる。" },
		},
		{
			name: { ja: "ゴッドブラスト" },
			damage: 200,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "自分のエネルギーをすべてトラッシュ。自分の場に「ユクシーLV.X」「アグノムLV.X」がいないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698492 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698492 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [481],
}

export default card
