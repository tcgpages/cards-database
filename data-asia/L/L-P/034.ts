import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "チコリータ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "いい かおりの はっぱは まわりの しつどや おんどを さぐる のうりょくを もっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608573,
				cardmarket: 566148,
			},
		},
	],
	rarity: "Promo",
	dexId: [152],
}

export default card
