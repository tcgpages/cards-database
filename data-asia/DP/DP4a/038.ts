import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "クレセリア" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Basic",
	level: 48,

	attacks: [
		{
			name: { ja: "つきのきらめき" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "場に「スタジアム」があるなら、自分のダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "みかづきのまい" },
			damage: 50,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "のぞむなら、自分のエネルギーを2個トラッシュしてよい。その場合、自分のベンチポケモン1匹から、ダメージカウンターをすべてとる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698698,
				tcgplayer: 606750,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698698,
				tcgplayer: 606750,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [488],
}

export default card
