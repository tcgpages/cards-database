import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ニドラン♀" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "たたかいを このまない せいかく。 どくバリから ぶんぴつされる どくは ひとしずくでも いのちとりだ。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「ニドラン♂」または「ニドラン♀」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "どくばり" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699048,
				tcgplayer: 605788,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699048,
				tcgplayer: 605788,
			},
		},
	],
	rarity: "Common",
	dexId: [29],
}

export default card
