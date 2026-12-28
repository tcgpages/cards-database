import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "メブキジカ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "季節によって 住処を 変える。 人々は メブキジカの ツノで 季節の 移り変わりを 感じる。" },
	stage: "Stage1",
	evolveFrom: { ja: "シキジカ" },

	attacks: [
		{
			name: { ja: "しぜんのちから" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "おたがいのポケモンについている草エネルギーの合計×10ダメージを追加。" },
		},
		{
			name: { ja: "ウッドホーン" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569997,
				tcgplayer: 600828,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569997 },
		},
	],
	rarity: "Uncommon",
	dexId: [586],
}

export default card
