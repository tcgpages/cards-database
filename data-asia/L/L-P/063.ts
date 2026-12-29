import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "スイクン" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "すがたを あらわしたとき なぜか きたかぜが ふくといわれる だいちを かけめぐる ポケモン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しんそく" },
			effect: { ja: "このポケモンの「にげるエネルギー」は、このポケモンについている水エネルギーの数ぶん、少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "つなみ" },
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608602,
				cardmarket: 566203,
			},
		},
	],
	rarity: "Promo",
	dexId: [245],
}

export default card
