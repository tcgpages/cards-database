import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
		{
			name: { ja: "ひのこ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765684 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765684 },
		},
	],
	rarity: "Common",
	dexId: [37],
}

export default card
