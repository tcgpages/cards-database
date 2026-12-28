import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "ワタシラガ" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "頭の 綿毛で つくった 糸は 光沢があり とても 美しい。 ガラル地方の 名産品。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒメンカ" },

	attacks: [
		{
			name: { ja: "まんたんのタネ" },
			cost: ["Colorless"],
			effect: { ja: "自分のベンチポケモンを1匹選び、HPをすべて回復する。" },
		},
		{
			name: { ja: "ふいをつく" },
			damage: 50,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523655,
				tcgplayer: 594311,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [830],
}

export default card
