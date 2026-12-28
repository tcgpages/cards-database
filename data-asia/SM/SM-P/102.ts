import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ケケンカニ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "トップを 目指すはずが 雪山に 迷い登り 寒さに 耐えるうちに 毛が 生えてきて 進化していた。" },
	stage: "Stage1",
	evolveFrom: { ja: "マケンカニ" },

	attacks: [
		{
			name: { ja: "ガッツハンマー" },
			damage: 80,
			cost: ["Fighting"],
			effect: { ja: "このポケモンにも、このポケモンにのっているダメカンの数×10ダメージ。" },
		},
		{
			name: { ja: "ダブルスタンプ" },
			damage: "80+",
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598179,
				cardmarket: 468894,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [740],
}

export default card
