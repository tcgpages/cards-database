import { Card } from "../../../interfaces"
import Set from "../L-P"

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
			thirdParty: {
				tcgplayer: 608575,
				cardmarket: 566150,
			},
		},
	],
	rarity: "Promo",
	dexId: [158],
}

export default card
