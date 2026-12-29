import { Card } from "../../../interfaces"
import Set from "../BKv"

const card: Card = {
	set: Set,
	name: { ja: "クマシュン" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "いつも 鼻水を 垂らしている。 鼻水を すすって 技を 出す。 鼻水が 技の 素 なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つららパンチ" },
			damage: 30,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605030,
				cardmarket: 569808,
			},
		},
	],
	rarity: "None",
	dexId: [613],
}

export default card
