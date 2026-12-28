import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "パウワウ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "水色の 体毛に 覆われた 皮膚は 分厚くて 丈夫。 零下４０度でも 活動できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スノーアイス" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562955,
				tcgplayer: 602897,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562955 },
		},
	],
	rarity: "Common",
	dexId: [86],
}

export default card
