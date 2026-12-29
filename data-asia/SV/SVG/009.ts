import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "リザードンex" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 330,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ブレイブウイング" },
			damage: "60+",
			cost: ["Fire"],
			effect: { ja: "このポケモンにダメカンがのっているなら、100ダメージ追加。" },
		},
		{
			name: { ja: "ばくえんのうず" },
			damage: 330,
			cost: ["Fire", "Fire", "Fire", "Fire"],
			effect: { ja: "このポケモンについているエネルギーを3個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744972,
				tcgplayer: 589027,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [6],
}

export default card
