import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ホルビー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "大きな 耳で 地面を 掘って 巣穴を 作る。 一晩中 休まずに 掘り続けられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564583,
				tcgplayer: 606185,
			},
		},
	],
	rarity: "None",
	dexId: [659],
}

export default card
