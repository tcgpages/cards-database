import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "弱った 仲間の ピカチュウに 電気を流し ショックを与えて 元気を 分けることも ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567918 },
		},
	],
	rarity: "None",
	dexId: [25],
}

export default card
