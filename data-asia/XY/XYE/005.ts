import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "エレブー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "強い 電気が 大好物で 大きな 発電所などに しばしば 現れる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げんこつ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563454,
				tcgplayer: 605282,
			},
		},
	],
	rarity: "None",
	dexId: [125],
}

export default card
