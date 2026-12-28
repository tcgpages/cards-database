import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "パラセクト" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "からだよりも おおきな キノコが パラセクトを あやつっている。 どくの ほうしを ばらまく。" },
	stage: "Stage1",
	evolveFrom: { ja: "パラス" },
	level: 36,

	attacks: [
		{
			name: { ja: "かげきなほうし" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "この番に、自分が「パラス」から進化していたなら、このワザのダメージは「40」になり、相手をどくとねむりにする。" },
		},
		{
			name: { ja: "きんしをのばす" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とる。" },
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
				cardmarket: 698996,
				tcgplayer: 605880,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698996,
				tcgplayer: 605880,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [47],
}

export default card
