import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "コアルヒー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "飛ぶよりも 泳ぐのが 得意で 水中に 潜っては 大好きな 水ゴケを うれしそうに 食べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はばたく" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568791 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [580],
}

export default card
