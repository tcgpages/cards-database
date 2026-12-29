import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ムウマージ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ムウマ" },
	level: 33,

	attacks: [
		{
			name: { ja: "はかいのじゅもん" },
			damage: "20×",
			cost: [],
			effect: { ja: "おたがいの場の「ポケモンのどうぐ」「ワザマシン」を合計4枚まで選び、トラッシュ。その後、トラッシュしたカードの枚数×20ダメージ。" },
		},
		{
			name: { ja: "きょうふのじゅもん" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のベンチポケモンが4匹以上いるなら、その中から1匹を選び、そのポケモンと、そのポケモンについているすべてのカードを、相手プレイヤーの手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690593,
				tcgplayer: 608194,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690593,
				tcgplayer: 608194,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [429],
}

export default card
