import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "エンブオーEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "スパイラルパンチ" },
			damage: "20+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージを追加。" },
		},
		{
			name: { ja: "ストロングフレア" },
			damage: 150,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563452,
				tcgplayer: 605280,
			},
		},
	],
	rarity: "None",
	dexId: [500],
}

export default card
