import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "カメテテ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "体を 伸ばす 反動で 岩を 持ち上げて 歩く。 波打ち際で 流されてきた 海藻を 食べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふりまわす" },
			damage: "10+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562962,
				tcgplayer: 602904,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562962 },
		},
	],
	rarity: "Common",
	dexId: [688],
}

export default card
