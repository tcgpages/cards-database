import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ビークイン" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "胴体が 子供たちの 巣穴に なっている。 ミツハニーの 集めた ミツで 子供たちを 育てる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミツハニー" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ダブル" },
			effect: { ja: "このポケモンは、「ポケモンのどうぐ」を2枚までつけられる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ビードレイン" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563523,
				tcgplayer: 603987,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563523,
				tcgplayer: 603987,
			},
		},
	],
	rarity: "Common",
	dexId: [416],
}

export default card
