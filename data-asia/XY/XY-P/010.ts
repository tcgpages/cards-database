import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ガブリアスEX" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 170,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ダブルチョップ" },
			damage: "30×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "パワーブラスト" },
			damage: 120,
			cost: ["Water", "Fighting", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601915,
				cardmarket: 552544,
			},
		},
	],
	rarity: "Promo",
	dexId: [445],
}

export default card
