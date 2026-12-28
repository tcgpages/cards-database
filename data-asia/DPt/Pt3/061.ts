import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ジーランス" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",
	level: 39,

	attacks: [
		{
			name: { ja: "しんかいあつ" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のにげるエネルギーは、2個ぶん多くなる。" },
		},
		{
			name: { ja: "アクアウェーブ" },
			damage: "40+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 677612 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677612 },
		},
	],
	rarity: "Uncommon",
	dexId: [369],
}

export default card
