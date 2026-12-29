import { Card } from "../../../interfaces"
import Set from "../GBR"

const card: Card = {
	set: Set,
	name: { ja: "ラクライ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "体毛に ためた 電気を 使い 筋肉を 刺激することで 瞬発力を 高める。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "クイックターン" },
			damage: "20×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604860,
				cardmarket: 568960,
			},
		},
	],
	rarity: "None",
	dexId: [309],
}

export default card
