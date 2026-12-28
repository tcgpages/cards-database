import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "ガルーラ" },
	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "子どもの いない ガルーラが 遭難した 人間の 子を 育てていたという 記録がある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "スパイクドロー" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札を2枚引く。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744983,
				tcgplayer: 589040,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [115],
}

export default card
