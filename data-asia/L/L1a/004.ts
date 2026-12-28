import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "イトマル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "えものが ちかくを とおりかかるまで じぶんの すで なんにちも おなじ かっこうで じっと まちつづける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶらさがる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "クモのす" },
			cost: ["Grass"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669918,
				tcgplayer: 608006,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669918,
				tcgplayer: 608077,
			},
		},
	],
	rarity: "Common",
	dexId: [167],
}

export default card
