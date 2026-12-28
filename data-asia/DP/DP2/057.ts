import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ズバット" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "くちから だす ちょうおんぱで りょうめが なくても まわりの しょうがいぶつを さっちできる。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "ちょうおんぱ" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699051,
				tcgplayer: 605784,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699051,
				tcgplayer: 605784,
			},
		},
	],
	rarity: "Common",
	dexId: [41],
}

export default card
