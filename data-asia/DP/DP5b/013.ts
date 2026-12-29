import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ウリムー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "かれくさの したに はえた キノコが だいこうぶつ。においで キノコを さがすうちに おんせんを みつける。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "かぎわける" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュのカードを1枚、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "つきたおし" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698343,
				tcgplayer: 607006,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698343,
				tcgplayer: 607006,
			},
		},
	],
	rarity: "Common",
	dexId: [220],
}

export default card
