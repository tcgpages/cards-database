import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ゼニガメ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "甲羅に 閉じこもり 身を守る。 相手の すきを 見逃さず 水を 吹き出して 反撃する。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "こうらシールド" },
			effect: { ja: "このポケモンは、ベンチにいるかぎり、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "みずしぶき" },
			damage: "10+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 568417 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568417 },
		},
	],
	rarity: "Common",
	dexId: [7],
}

export default card
