import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札のポケモンを1枚、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "くすぐる" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669145,
				tcgplayer: 608702,
			},
		},
	],
	rarity: "None",
	dexId: [133],
}

export default card
