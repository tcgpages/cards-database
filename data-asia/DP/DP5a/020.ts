import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ニョロトノ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "ニョロトノを リーダーに グループが つくられる。ニョロトノの なきごえが ニョロモたちを したがわせる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニョロゾ" },
	level: 49,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "げんきのしるし" },
			effect: {
				ja: "自分の場に「ニョロモ」「ニョロゾ」「ニョロボン」がいるなら、自分の場の「ニョロモ」「ニョロゾ」「ニョロボン」が使うワザの、相手のバトルポケモンに与えるダメージは、すべて「+60」される。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "かえるとび" },
			damage: "40+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698469,
				tcgplayer: 606919,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698469,
				tcgplayer: 606919,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [186],
}

export default card
