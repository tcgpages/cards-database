import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ドガース" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 22,

	attacks: [
		{
			name: { ja: "どぎついガス" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくとこんらんにする。" },
		},
		{
			name: { ja: "おならボム" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "自分にも、弱点・抵抗力に関係なく、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678124,
				tcgplayer: 607151,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678124 },
		},
	],
	rarity: "Common",
	dexId: [109],
}

export default card
