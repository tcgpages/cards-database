import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーEX" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "エックスボール" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンについているエネルギーの数×20ダメージ。" },
		},
		{
			name: { ja: "サイコドライブ" },
			damage: 120,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604805,
				cardmarket: 568209,
			},
		},
	],
	rarity: "None",
	dexId: [150],
}

export default card
