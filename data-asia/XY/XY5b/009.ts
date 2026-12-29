import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "タッツー" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "サンゴの 陰に 住処を 作る。 危険を 感じると 口から 真っ黒い 墨を 吐いて 逃げる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あわ" },
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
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
				cardmarket: 563763,
				tcgplayer: 603756,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563763,
				tcgplayer: 603756,
			},
		},
	],
	rarity: "Common",
	dexId: [116],
}

export default card
