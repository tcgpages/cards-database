import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ニャスパー" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "わたしの いちばん。 とびきり かわいい。 ちいさな おひめさま。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "キラキラ" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563131,
				tcgplayer: 605459,
			},
		},
	],
	rarity: "Common",
	dexId: [677],
}

export default card
