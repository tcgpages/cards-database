import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ゴクリン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "心臓や 脳みそは 小さく 体の 大部分が 胃袋。 なんでも 溶かす 胃液を 出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくガス" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "ヘドロばくだん" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563994,
				tcgplayer: 603580,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563994 },
		},
	],
	rarity: "Common",
	dexId: [316],
}

export default card
