import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "スイクン" },
	illustrator: "so-taro",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "一瞬で 汚く 濁った 水も 清める 力を 持つ。 北風の 生まれ変わり という。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 20,
			cost: ["Water"],
		},
		{
			name: { ja: "オーロラループ" },
			damage: 130,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーを2個選び、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568721 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [245],
}

export default card
