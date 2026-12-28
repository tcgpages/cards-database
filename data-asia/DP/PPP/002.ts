import { Card } from "../../../interfaces"
import Set from "../PPP"

const card: Card = {
	set: Set,
	name: { ja: "ヒコザル" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],
	stage: "Basic",
	level: "7",

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613883,
				cardmarket: 566513,
			},
		},
	],
	rarity: "Promo",
	dexId: [390],
}

export default card
