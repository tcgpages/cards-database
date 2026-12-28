import { Card } from "../../../interfaces"
import Set from "../DPt-EPg"

const card: Card = {
	set: Set,
	name: { ja: "マスキッパ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "しっちたいに はえる きにまきつき あまいかおりの だえきで えものを おびきよせては ひとくちで たべる。" },
	stage: "Basic",
	level: 39,

	attacks: [
		{
			name: { ja: "どくをはく" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
		{
			name: { ja: "あまいだえき" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678502 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678502,
				tcgplayer: 609059,
			},
		},
	],
	rarity: "None",
	dexId: [455],
}

export default card
