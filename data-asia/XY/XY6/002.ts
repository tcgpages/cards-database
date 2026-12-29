import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ナッシー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "歩く 熱帯雨林と 呼ばれる。 大きくなった 頭の ひとつが 地面に 落ちると タマタマになる。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマタマ" },

	attacks: [
		{
			name: { ja: "とりばらい" },
			damage: "20×",
			cost: ["Grass"],
			effect: { ja: "相手の場にいる無ポケモンの数×20ダメージ。" },
		},
		{
			name: { ja: "タネばくだん" },
			damage: 80,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563611,
				tcgplayer: 603827,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563611,
				tcgplayer: 603827,
			},
		},
	],
	rarity: "Common",
	dexId: [103],
}

export default card
