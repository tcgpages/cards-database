import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "コライドンex" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 230,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ツメできりさく" },
			damage: 50,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "リベンジバスター" },
			damage: "100+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "自分のベンチポケモンにダメカンがのっているなら、120ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801315,
				tcgplayer: 630226,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [1007],
}

export default card
