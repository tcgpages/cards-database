import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ムンナ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "悪い 夢に うなされている ポケモンや 人の 前に 現われ その夢を 食べてしまう ポケモン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "えんかくさいみん" },
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。ウラなら、自分のバトルポケモンをねむりにする。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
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
				cardmarket: 568616,
				tcgplayer: 601563,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568616,
				tcgplayer: 601563,
			},
		},
	],
	rarity: "Common",
	dexId: [517],
}

export default card
