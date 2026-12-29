import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "カットロトム" },
	illustrator: "Yusuke Ohmura",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Basic",
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "カットシフト" },
			effect: { ja: "自分の番に1回使える。この番の終わりまで、このポケモンのタイプは草タイプになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "かりとる" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン全員から、エネルギーをそれぞれ1個ずつトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678115,
				tcgplayer: 607231,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678115,
				tcgplayer: 607231,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [479],
}

export default card
