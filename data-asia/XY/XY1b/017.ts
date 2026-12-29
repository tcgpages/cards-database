import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "パルシェン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "潮の 流れが 激しい 海に 生息している パルシェンの 殻の トゲは 大きく 鋭い。" },
	stage: "Stage1",
	evolveFrom: { ja: "シェルダー" },

	attacks: [
		{
			name: { ja: "はさみつぶす" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。さらに、そのポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "とげキャノン" },
			damage: "30×",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを5回投げ、オモテの数×30ダメージ。" },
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
				cardmarket: 564444,
				tcgplayer: 603154,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564444,
				tcgplayer: 603154,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [91],
}

export default card
