import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ヌマクロー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "ぬかるんだ あしばでも しっかり あるける じょうぶな あしこし。 どろに からだを うめて ねむる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミズゴロウ" },
	level: 23,

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "どろんこばくだん" },
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。選んだポケモン以外の相手のポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698678,
				tcgplayer: 606774,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698678,
				tcgplayer: 606774,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [259],
}

export default card
