import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "キノココ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "あたまの てっぺんから どくほうしを ふきだす。ほうしを すいこむと からだの ふしぶしが いたくなる。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "どくのほうし" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698781,
				tcgplayer: 605972,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698781,
				tcgplayer: 605972,
			},
		},
	],
	rarity: "Common",
	dexId: [285],
}

export default card
