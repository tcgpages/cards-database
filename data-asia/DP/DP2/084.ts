import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ドードー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "2つの あたまの のうみそは テレパシーのような ちからで きもちを つうじあわせているらしい。" },
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "にどづき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
		{
			name: { ja: "かそくづき" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の自分の番、自分は「かそくづき」を使えない。" },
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
				cardmarket: 699078,
				tcgplayer: 605792,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699078,
				tcgplayer: 605792,
			},
		},
	],
	rarity: "Common",
	dexId: [84],
}

export default card
