import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "タツベイ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "こわいかお" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手は、ワザを使えず、にげるもできない。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690631,
				tcgplayer: 608109,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690631,
				tcgplayer: 608109,
			},
		},
	],
	rarity: "Common",
	dexId: [371],
}

export default card
