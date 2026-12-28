import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "メラルバ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "大昔は 太陽の遣い と 崇められたが しばしば 山火事を 起こすこともあり 煙たがられた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おにび" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801247,
				tcgplayer: 630174,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [636],
}

export default card
