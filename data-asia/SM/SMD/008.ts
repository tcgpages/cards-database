import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンス" },
	illustrator: "Nakano Satoshi",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "光や ショックを 嫌う。 攻撃されると 体が ふくらみ 反撃が 強力に なる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パーティアタック" },
			damage: "30×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分の場のポケモンの数ぶんコインを投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561349,
				tcgplayer: 598637,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [202],
}

export default card
