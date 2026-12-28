import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ワニノコ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "ちいさいながらも あばれんぼう。 めのまえで うごくものが あれば とにかく かみついてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アクアテール" },
			damage: "30+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数ぶんコインを投げ、オモテ×20ダメージを追加。" },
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
				tcgplayer: 608554,
				cardmarket: 566072,
			},
		},
	],
	rarity: "Promo",
	dexId: [158],
}

export default card
