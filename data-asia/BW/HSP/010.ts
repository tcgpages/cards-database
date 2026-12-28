import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "ダルマッカ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "ダルマッカの フンは 熱いので 昔の 人は 懐に 入れて 体を 温めていたのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひをふく" },
			damage: "10+",
			cost: ["Fire"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875504 },
		},
	],
	rarity: "None",
	dexId: [554],
}

export default card
