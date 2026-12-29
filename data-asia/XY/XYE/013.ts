import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "ノコッチ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "尻尾で 地面を 掘って 迷路のような 巣穴を 作る。 羽で 少しだけ 飛べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを1枚選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563462,
				tcgplayer: 605290,
			},
		},
	],
	rarity: "None",
	dexId: [206],
}

export default card
