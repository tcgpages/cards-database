import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ペリッパー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "口の中に 小さなポケモンや タマゴを入れて 安全な 場所に 届けてくれる 空の 運び屋。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャモメ" },

	attacks: [
		{
			name: { ja: "のみこむ" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "みずのはどう" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563627,
				tcgplayer: 603851,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563627,
				tcgplayer: 603851,
			},
		},
	],
	rarity: "Common",
	dexId: [279],
}

export default card
