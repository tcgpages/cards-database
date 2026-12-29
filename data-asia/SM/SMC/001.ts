import { Card } from "../../../interfaces"
import Set from "../SMC"

const card: Card = {
	set: Set,
	name: { ja: "マダツボミ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "ひょろっとした 体つきだが 獲物を 捕らえるときの 動きは 目にも とまらないほど 素早い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つるのムチ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565101 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [69],
}

export default card
