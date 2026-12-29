import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "コモルー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "タツベイ" },

	attacks: [
		{
			name: { ja: "いかり" },
			damage: "10+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加する。" },
		},
		{
			name: { ja: "ころがりタックル" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fire", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765755 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765755 },
		},
	],
	rarity: "Uncommon",
	dexId: [372],
}

export default card
