import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "コロモリ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "暗い 森や 洞穴で 暮らす。 鼻の 穴から 超音波を 出して あたりの 様子を 探る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かぜおこし" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570014,
				tcgplayer: 600843,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570014,
				tcgplayer: 600843,
			},
		},
	],
	rarity: "Common",
	dexId: [527],
}

export default card
