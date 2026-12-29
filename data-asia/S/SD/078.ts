import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "チルット" },
	illustrator: "0313",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "真綿の ような 翼の 手入れは 絶対に 欠かさない。 汚れると 水浴びをして きれいに 洗う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482084,
				tcgplayer: 594985,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [333],
}

export default card
