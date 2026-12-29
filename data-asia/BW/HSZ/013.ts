import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "弱った 仲間の ピカチュウに 電気を流し ショックを与えて 元気を 分けることも ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ピカパンチ" },
			damage: 10,
			cost: ["Lightning"],
		},
		{
			name: { ja: "ダブルボルト" },
			damage: "40×",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568900 },
		},
	],
	rarity: "None",
	dexId: [25],
}

export default card
