import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

const card: Card = {
	set: Set,
	name: { ja: "ペラップ" },
	illustrator: "Satoshi Ohta",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "ベロは にんげんのものに そっくり。 そのため にんげんの はなすことばを じょうずに まねることが できる。" },
	stage: "Basic",
	level: 28,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「たねポケモン」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "きゅうこうか" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678422,
				tcgplayer: 608971,
			},
		},
	],
	rarity: "None",
	dexId: [441],
}

export default card
