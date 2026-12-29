import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

const card: Card = {
	set: Set,
	name: { ja: "マスキッパ" },
	illustrator: "Satoshi Ohta",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "しっちたいに はえる きにまきつき あまいかおりの だえきで えものを おびきよせては ひとくちで たべる。" },
	stage: "Basic",
	level: 34,

	attacks: [
		{
			name: { ja: "つるのムチ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "のみこむ" },
			damage: 30,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手に与えたダメージぶんのダメージカウンターを、自分からとる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678416,
				tcgplayer: 608970,
			},
		},
	],
	rarity: "None",
	dexId: [455],
}

export default card
