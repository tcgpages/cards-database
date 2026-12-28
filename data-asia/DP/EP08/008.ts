import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ヒコザル" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 40,
	types: ["Fire"],

	description: { ja: "おしりの ほのおは おなかで つくられた ガスが ねんりょう。あめに ぬれても きえない。" },
	stage: "Basic",
	level: "6",

	attacks: [
		{
			name: { ja: "ほのお" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "とびかかる" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690689,
				tcgplayer: 609344,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690689,
				tcgplayer: 609344,
			},
		},
	],
	rarity: "None",
	dexId: [390],
}

export default card
