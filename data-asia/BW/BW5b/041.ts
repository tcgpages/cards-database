import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ナマケロ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "１日のうち ほとんどの 時間を 寝転がって 過ごす。 その 様子を 見ていると 眠気に 襲われる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶったらねる" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "このポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569115,
				tcgplayer: 601509,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569115 },
		},
	],
	rarity: "Common",
	dexId: [287],
}

export default card
