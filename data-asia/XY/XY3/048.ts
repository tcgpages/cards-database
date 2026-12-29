import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "キノガッサ" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "短い 腕は パンチを 出すとき グーンと 伸びる。 プロボクサー 顔負けの テクニックを 持つ。" },
	stage: "Stage1",
	evolveFrom: { ja: "キノココ" },

	attacks: [
		{
			name: { ja: "ギガドレイン" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "スカイアッパー" },
			damage: 70,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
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
				cardmarket: 564103,
				tcgplayer: 603447,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564103 },
		},
	],
	rarity: "Uncommon",
	dexId: [286],
}

export default card
