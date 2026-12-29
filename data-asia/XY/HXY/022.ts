import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ブルー" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "活発で 遊び好きな 性格。 懐いてくれるので 一緒に 遊びたがる 女性も 多い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564575,
				tcgplayer: 606216,
			},
		},
	],
	rarity: "None",
	dexId: [209],
}

export default card
