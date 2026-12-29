import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ノクタス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "サボネア" },
	level: 44,

	attacks: [
		{
			name: { ja: "きずにつきさす" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のポケモン1匹に、50ダメージ。" },
		},
		{
			name: { ja: "どくじっけん" },
			damage: 20,
			cost: ["Grass", "Darkness"],
			effect: {
				ja: "のぞむなら、自分の草エネルギーを1個、または悪エネルギーを1個トラッシュしてよい。草をトラッシュしたなら、相手をどくにする。悪をトラッシュしたなら、相手をマヒにする。",
			},
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678592,
				tcgplayer: 607067,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678592,
				tcgplayer: 607067,
			},
		},
	],
	rarity: "Rare",
	dexId: [332],
}

export default card
