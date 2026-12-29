import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ハスブレロ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ハスボー" },

	attacks: [
		{
			name: { ja: "ダブルひっかき" },
			damage: "30×",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを2回投げオモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784393 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784393 },
		},
	],
	rarity: "Rare",
	dexId: [271],
}

export default card
