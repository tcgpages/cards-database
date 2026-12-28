import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "パチリス" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "ほっぺの でんきぶくろで つくった でんきを しっぽから うちだす。きの うえで せいかつしている。" },
	stage: "Basic",
	level: "25",

	attacks: [
		{
			name: { ja: "トランステール" },
			cost: [],
			effect: { ja: "自分のトラッシュの雷エネルギーを1枚、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "でんきショック" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690708 },
		},
	],
	rarity: "None",
	dexId: [417],
}

export default card
