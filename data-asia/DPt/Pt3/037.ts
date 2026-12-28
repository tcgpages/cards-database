import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "マイナン" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 33,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: [],
			effect: { ja: "自分の山札の雷の「たねポケモン」を2枚まで選び、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "トラッシュチャージ" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュの雷エネルギーを1枚、自分のポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 677580 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677580 },
		},
	],
	rarity: "Uncommon",
	dexId: [312],
}

export default card
