import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ジュゴン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "全身が 真っ白な 毛で 覆われている。 寒さに 強く むしろ 寒いほど 元気になる。" },
	stage: "Stage1",
	evolveFrom: { ja: "パウワウ" },
	level: 42,

	attacks: [
		{
			name: { ja: "ふかくもぐる" },
			cost: ["Water"],
			effect: { ja: "このポケモンのHPを「40」回復する。このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 90,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562483,
				tcgplayer: 606093,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [87],
}

export default card
