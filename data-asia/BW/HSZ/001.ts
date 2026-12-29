import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "人に 優しく 抱きしめられ ありがとうの 気持ちを 感じると 全身の 花が 開きだす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "リーフドレイン" },
			damage: 30,
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを1回投げオモテなら、このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568888 },
		},
	],
	rarity: "None",
	dexId: [492],
}

export default card
