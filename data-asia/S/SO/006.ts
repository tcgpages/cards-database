import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "昔から 多くの 人を 虜にした 美しい ポケモン。 飛ぶように 軽やかに 走る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },

	attacks: [
		{
			name: { ja: "ほのおのツメ" },
			damage: 40,
			cost: ["Fire"],
		},
		{
			name: { ja: "ヒートタックル" },
			damage: 160,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 681833 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [59],
}

export default card
