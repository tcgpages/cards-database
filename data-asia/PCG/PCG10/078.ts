import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ザングース" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "めんえき" },
			effect: { ja: "このポケモンは特殊状態にならず、このポケモンが受けている特殊状態は、すべて消える。" },
		},
	],

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、「たねポケモン」を2枚まで選び出し、自分のベンチに出す。その後、その山札を切る。" },
		},
		{
			name: { ja: "するどいツメ" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765753 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765753 },
		},
	],
	rarity: "Rare",
	dexId: [335],
}

export default card
