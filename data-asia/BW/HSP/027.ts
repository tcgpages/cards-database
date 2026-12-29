import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "バッフロン" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "見境なく 突進して 頭突きを 食らわせる。 走っている 列車を 脱線させる 破壊力。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つのでつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ダブルスタンプ" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875521 },
		},
	],
	rarity: "None",
	dexId: [626],
}

export default card
