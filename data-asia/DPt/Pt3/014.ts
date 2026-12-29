import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ツチニン" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「たねポケモン」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "とびだしアタック" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモン1匹に、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677539,
				tcgplayer: 607386,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677539,
				tcgplayer: 607386,
			},
		},
	],
	rarity: "Common",
	dexId: [290],
}

export default card
