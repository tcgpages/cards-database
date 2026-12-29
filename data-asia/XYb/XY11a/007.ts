import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "走る 速度は 時速２４０キロ。 たてがみの 炎が 激しく 燃え 矢のように 駆け抜ける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポニータ" },

	attacks: [
		{
			name: { ja: "うしろげり" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "だいもんじ" },
			damage: 70,
			cost: ["Fire", "Fire"],
			effect: { ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562625,
				tcgplayer: 603244,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562625 },
		},
	],
	rarity: "Common",
	dexId: [78],
}

export default card
