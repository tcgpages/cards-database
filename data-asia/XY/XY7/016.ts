import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "メラルバ" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "火山の ふもとに 生息する。 ５本の ツノから 炎を 出して 襲ってきた 敵を 撃退する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563528,
				tcgplayer: 603941,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563528,
				tcgplayer: 603941,
			},
		},
	],
	rarity: "Common",
	dexId: [636],
}

export default card
