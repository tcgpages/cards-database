import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "マグマッグ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "火山地帯に 多く 発生。 暖かい ところを 探して のろのろ はいずり回っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564559,
				tcgplayer: 606214,
			},
		},
	],
	rarity: "None",
	dexId: [218],
}

export default card
