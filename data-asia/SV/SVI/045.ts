import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "様々な 姿に 進化する。 イーブイの 遺伝子は 進化の 秘密を 解き明かす カギだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを1枚選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761065,
				tcgplayer: 593407,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [133],
}

export default card
