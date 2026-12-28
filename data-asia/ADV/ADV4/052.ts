import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団のサイホーン" },
	illustrator: "Mt. TBT",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルづき" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモン全員に、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "つのでとっしん" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗する。" },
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
				cardmarket: 784254,
				tcgplayer: 612894,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784254,
				tcgplayer: 612894,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [111],
}

export default card
