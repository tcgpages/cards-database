import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アクア団のヘイガニ" },
	illustrator: "Jungo Suzuki",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にどバサミ" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げオモテ×10ダメージ。" },
		},
		{
			name: { ja: "ダークポイズン" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784236,
				tcgplayer: 612897,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784236,
				tcgplayer: 612897,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [341],
}

export default card
