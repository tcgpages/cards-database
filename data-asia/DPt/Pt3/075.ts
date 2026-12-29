import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ドゴーム" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ゴニョニョ" },
	level: 35,

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ふみならす" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の山札のカードを上から1枚トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677626,
				tcgplayer: 607452,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677626 },
		},
	],
	rarity: "Uncommon",
	dexId: [294],
}

export default card
