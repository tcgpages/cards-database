import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ワンリキー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "小柄な 体だけど 力持ち。 イシツブテなら 何匹も まとめて 軽々と 持ち上げ 投げ飛ばす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567551,
				tcgplayer: 602748,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567551,
				tcgplayer: 602748,
			},
		},
	],
	rarity: "Common",
	dexId: [66],
}

export default card
