import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "スリープ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "つきでた はなを ひくひくさせると みている ユメが わかるという。 だいこうぶつは たのしい ユメだ。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "さいみんじゅつ" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698689,
				tcgplayer: 606753,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698689,
				tcgplayer: 606753,
			},
		},
	],
	rarity: "Common",
	dexId: [96],
}

export default card
