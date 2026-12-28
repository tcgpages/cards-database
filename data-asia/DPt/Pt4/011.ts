import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ミノマダム くさきのミノ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ くさきのミノ" },
	level: 46,

	attacks: [
		{
			name: { ja: "マジカルニードル" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "自分のベンチポケモン1匹から、ダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "ミノりんぷん" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "自分の場に「ミノマダム すなちのミノ」がいるなら、相手をどくとやけどとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676144,
				tcgplayer: 607731,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676144,
				tcgplayer: 607731,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [413],
}

export default card
