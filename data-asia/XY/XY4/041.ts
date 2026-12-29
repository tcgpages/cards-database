import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ランプラー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "魂を 吸いとり 火を灯す。 人が 死ぬのを 待つため 病院を うろつくようになった。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトモシ" },

	attacks: [
		{
			name: { ja: "のろいのしずく" },
			cost: ["Psychic"],
			effect: { ja: "ダメカン3個を、相手のポケモンに好きなようにのせる。" },
		},
		{
			name: { ja: "よるのこうしん" },
			damage: "20×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュにあるワザ「よるのこうしん」を持つポケモンの枚数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563999,
				tcgplayer: 603593,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563999 },
		},
	],
	rarity: "Common",
	dexId: [608],
}

export default card
