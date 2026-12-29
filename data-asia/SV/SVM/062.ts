import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ヨーギラス" },
	illustrator: "Shimaris Yukichi",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "地中 深くで 生まれる。 まわりの 土を たいらげないと 地上に 出てこれない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801305,
				tcgplayer: 630216,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [246],
}

export default card
