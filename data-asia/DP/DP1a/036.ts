import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "マナフィ" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "つめたい うみの そこで うまれた。じぶんが うまれた うみの そこへ ながい きょりを およいで かえる。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「たねポケモン」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "アクアリング" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [490],
}

export default card
