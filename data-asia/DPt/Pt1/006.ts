import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ハスボー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",
	level: 14,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "すいすい" },
			effect: { ja: "このポケモンに水エネルギーがついているなら、このポケモンのにげるエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ちょっとすいとる" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンターを1個とる。" },
		},
		{
			name: { ja: "とびつく" },
			damage: "10+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678588 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678588 },
		},
	],
	rarity: "Common",
	dexId: [270],
}

export default card
