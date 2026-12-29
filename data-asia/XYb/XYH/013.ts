import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "チラーミィ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "きれい好きな 性格の ポケモン。 尻尾を ほうきがわりに いつも 住処の ほこりを 払っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しっぽでたたく" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562890,
				tcgplayer: 605432,
			},
		},
	],
	rarity: "None",
	dexId: [572],
}

export default card
