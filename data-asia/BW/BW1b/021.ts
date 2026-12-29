import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "フシデ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "頭と しっぽの 触角で まわりの 様子を 探る。 非常に 凶暴な 性格。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくばり" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569952,
				tcgplayer: 600894,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569952,
				tcgplayer: 600894,
			},
		},
	],
	rarity: "Common",
	dexId: [543],
}

export default card
