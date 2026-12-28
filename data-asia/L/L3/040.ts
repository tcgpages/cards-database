import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "スコルピ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "すなの なかに かくれて えものを まちぶせする。しっぽの ツメから どくを だして えものを しとめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まんりきしびれ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668825,
				tcgplayer: 608416,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668825 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668825 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668825 },
		},
	],
	rarity: "Common",
	dexId: [451],
}

export default card
