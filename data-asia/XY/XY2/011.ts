import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "リザードンEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "もえあがる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札から基本エネルギーを3枚まで選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "だいもんじ" },
			damage: 120,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564314,
				tcgplayer: 603338,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564314,
				tcgplayer: 603338,
			},
		},
	],
	rarity: "Double rare",
	dexId: [6],
}

export default card
