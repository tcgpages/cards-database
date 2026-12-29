import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "バチュル" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],

	description: { ja: "自分では 電気を つくれないので 他の 大きな ポケモンに とりつき 静電気を 吸いとる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Lightning"],
		},
		{
			name: { ja: "よるのこうしん" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュにあるワザ「よるのこうしん」を持つポケモンの枚数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562723,
				tcgplayer: 605541,
			},
		},
	],
	rarity: "None",
	dexId: [595],
}

export default card
