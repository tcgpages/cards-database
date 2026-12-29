import { Card } from "../../../interfaces"
import Set from "../SVOM"

const card: Card = {
	set: Set,
	name: { ja: "マリィのモルペコ" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "いつも タネを 食べて 空腹を 抑えているが 空腹が 過ぎると 心が 荒んで 粗暴になる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スパイクホイール" },
			damage: "20+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている悪エネルギーの数×40ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812489,
				tcgplayer: 619261,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [877],
}

export default card
