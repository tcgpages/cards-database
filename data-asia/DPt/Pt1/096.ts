import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "エビワラー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "プロボクサーの たましいが のりうつっている。パンチのスピードは しんかんせんよりも はやい。" },
	stage: "Basic",
	level: 33,

	attacks: [
		{
			name: { ja: "ジャブ" },
			damage: 20,
			cost: ["Fighting"],
		},
		{
			name: { ja: "スペシャルパンチ" },
			damage: 40,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678699,
				tcgplayer: 607087,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678699 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [107],
}

export default card
