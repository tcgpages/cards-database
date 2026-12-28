import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "バネブー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "しっぽを バネのかわりに いつも とびはねている。はねる しんどうで しんぞうを こどう させているのだ。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "サイケこうせん" },
			cost: ["Psychic"],
			effect: { ja: "相手をこんらんにする。" },
		},
		{
			name: { ja: "とびはねる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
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
				cardmarket: 698483,
				tcgplayer: 606928,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698483,
				tcgplayer: 606928,
			},
		},
	],
	rarity: "Common",
	dexId: [325],
}

export default card
