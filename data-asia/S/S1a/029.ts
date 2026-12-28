import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "デンヂムシ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "頑丈な 殻で 身を 守る。 顎の 先端から 電気を 流して 反撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "アゴジムシ" },

	attacks: [
		{
			name: { ja: "じゅうでん" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から雷エネルギーを2枚まで選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ピッカリだま" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570212 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [737],
}

export default card
