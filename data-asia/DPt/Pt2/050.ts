import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ナックラー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",
	level: 14,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "すなをまとう" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分のトラッシュの闘の基本エネルギーを1枚、このポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "おしつぶす" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "自分のエネルギー×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678130,
				tcgplayer: 607165,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678130,
				tcgplayer: 607165,
			},
		},
	],
	rarity: "Common",
	dexId: [328],
}

export default card
