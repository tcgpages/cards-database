import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ホエルコ" },
	illustrator: "Satoshi Ohta",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "はれた ひは すなはまに あがり ボールのように はずんで あそぶ。 はなから みずを ふきあげる。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "つなみ" },
			damage: 10,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698680,
				tcgplayer: 606808,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698680,
				tcgplayer: 606808,
			},
		},
	],
	rarity: "Common",
	dexId: [320],
}

export default card
