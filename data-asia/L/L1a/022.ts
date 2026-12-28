import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ワニノコ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "はったつした あごは パワフルで なんでも かみくだいて しまうので おやのトレーナーでも ようちゅうい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "スプラッシュ" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669936,
				tcgplayer: 608024,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669936 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669936 },
		},
	],
	rarity: "Common",
	dexId: [158],
}

export default card
