import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "コイキング" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "大昔は まだ もう少し 強かったらしい。 しかし 今は 悲しいくらいに 弱いのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すんごいはねる" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563531,
				tcgplayer: 603948,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563531 },
		},
	],
	rarity: "Common",
	dexId: [129],
}

export default card
