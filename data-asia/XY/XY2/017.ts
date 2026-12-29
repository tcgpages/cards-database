import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ヒンバス" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "なんでも 食べるので 汚い 川や 湖でも 生きていける。 だれも 注目しない ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふいをつく" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564320,
				tcgplayer: 603347,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564320 },
		},
	],
	rarity: "Common",
	dexId: [349],
}

export default card
