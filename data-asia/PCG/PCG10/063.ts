import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ココドラ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほりあてる" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュからエネルギーを1枚選び出し、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765738 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765738 },
		},
	],
	rarity: "Common",
	dexId: [304],
}

export default card
