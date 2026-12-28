import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ポッポ" },
	illustrator: "Hironobu Yoshida",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "たたかいを このまない おとなしい せいかくだが へたに てを だすと きょうれつに はんげきされるぞ。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "なきごえ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手が使うワザによるダメージは、「-20」される。" },
		},
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698869,
				tcgplayer: 605952,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698869,
				tcgplayer: 605952,
			},
		},
	],
	rarity: "Common",
	dexId: [16],
}

export default card
