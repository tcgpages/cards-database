import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ナマズン" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "沼の 底に 住処を 作る。 生き物なら 好き嫌いなく なんでも 食べてしまう 大食らい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドジョッチ" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "α（アルファ）グロウ" },
			effect: { ja: "このポケモンに、手札からエネルギーをつけるとき、同時に2枚までつけられる。（ワザ・特性・トレーナーズでつける場合はのぞく。）" },
		},
	],

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
		},
		{
			name: { ja: "じしん" },
			damage: 120,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563774,
				tcgplayer: 603802,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563774,
				tcgplayer: 603802,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [340],
}

export default card
