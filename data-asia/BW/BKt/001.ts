import { Card } from "../../../interfaces"
import Set from "../BKt"

const card: Card = {
	set: Set,
	name: { ja: "バチュル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "街中で 暮らす バチュルは 民家の コンセントから 電気を 吸い取る 術を 覚えている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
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
				tcgplayer: 605013,
				cardmarket: 569816,
			},
		},
	],
	rarity: "None",
	dexId: [595],
}

export default card
