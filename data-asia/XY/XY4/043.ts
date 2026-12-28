import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "バケッチャ" },
	illustrator: "HiRON",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "成仏できない 魂を カボチャの 体に 入れている。 日暮れと ともに 動きはじめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "よるのこうしん" },
			damage: "20×",
			cost: ["Colorless", "Colorless", "Colorless"],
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
				cardmarket: 564001,
				tcgplayer: 603616,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564001 },
		},
	],
	rarity: "Common",
	dexId: [710],
}

export default card
