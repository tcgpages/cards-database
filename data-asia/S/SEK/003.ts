import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "タッツー" },
	illustrator: "Taira Akitsu",
	category: "Pokemon",
	hp: 40,
	types: ["Water"],

	description: { ja: "サンゴの 陰に 住処を 作る。 危険を 感じると 口から 真っ黒い 墨を 吐いて 逃げる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523730,
				tcgplayer: 594262,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [116],
}

export default card
