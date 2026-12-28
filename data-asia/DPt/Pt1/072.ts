import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ナマケロ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージ。" },
		},
		{
			name: { ja: "なまける" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンターをすべてとる。次の自分の番、自分はワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678672,
				tcgplayer: 607040,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678672,
				tcgplayer: 607040,
			},
		},
	],
	rarity: "Common",
	dexId: [287],
}

export default card
