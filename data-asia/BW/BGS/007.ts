import { Card } from "../../../interfaces"
import Set from "../BGS"

const card: Card = {
	set: Set,
	name: { ja: "ドッコラー" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "いつも 角材を 抱えている。 建築 現場に 現れて 工事を 手伝う ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ぶちかます" },
			damage: 30,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604906,
				cardmarket: 569317,
			},
		},
	],
	rarity: "None",
	dexId: [532],
}

export default card
