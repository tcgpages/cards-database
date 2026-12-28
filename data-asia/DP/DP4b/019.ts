import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "フリーザー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "でんせつの とりポケモン。 くうきちゅうの すいぶんを こおらせ ふぶきを つくりだすことが できる。" },
	stage: "Basic",
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "こごえるさけび" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。コインを1回投げオモテなら、相手のバトルポケモン1匹をマヒにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ふぶき" },
			damage: 60,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン全員にも、それぞれ10ダメージ。ウラなら、自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698609,
				tcgplayer: 606818,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698609,
				tcgplayer: 606818,
			},
		},
	],
	rarity: "Rare",
	dexId: [144],
}

export default card
