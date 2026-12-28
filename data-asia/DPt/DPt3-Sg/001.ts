import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ミロカロスC" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Basic",
	level: 58,

	attacks: [
		{
			name: { ja: "アクアテール" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "自分の水エネルギーの数ぶんコインを投げ、オモテ×20ダメージを追加。" },
		},
		{
			name: { ja: "まきつく" },
			damage: 30,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676469 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676469 },
		},
	],
	rarity: "None",
	dexId: [350],
	suffix: "SP",
}

export default card
