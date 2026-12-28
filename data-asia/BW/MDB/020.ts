import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "ランクルス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "岩を 握りつぶす 握力の 腕を 操り 戦う。 高い 知能を 持つ ポケモン。" },
	stage: "Stage2",
	evolveFrom: { ja: "ダブラン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ダメージスワップ" },
			effect: { ja: "自分のポケモンにのっているダメカンを1個選び、自分の別のポケモンにのせ替える。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコウェーブ" },
			damage: "30+",
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568216 },
		},
	],
	rarity: "None",
	dexId: [579],
}

export default card
