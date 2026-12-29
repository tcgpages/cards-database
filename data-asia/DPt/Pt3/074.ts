import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ゴニョニョ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "おんち" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 677625,
				tcgplayer: 607397,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677625 },
		},
	],
	rarity: "Common",
	dexId: [293],
}

export default card
