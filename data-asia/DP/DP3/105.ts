import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ピッピ" },
	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "おうふくビンタ" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698888,
				tcgplayer: 605899,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698888,
				tcgplayer: 605899,
			},
		},
	],
	rarity: "Common",
	dexId: [35],
}

export default card
