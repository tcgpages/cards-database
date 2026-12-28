import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "チャオブー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "食べた ものを 燃料にして 胃袋で 炎を 燃やすのだ。 怒ると 火力が 上がる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポカブ" },

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "ひをふく" },
			damage: "40+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568894 },
		},
	],
	rarity: "None",
	dexId: [499],
}

export default card
