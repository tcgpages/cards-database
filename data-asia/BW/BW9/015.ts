import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "オクタン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "穴に 入りたがる 性質で 岩穴や ツボを 好み そこから スミを 吹きだして 攻撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "テッポウオ" },

	attacks: [
		{
			name: { ja: "ねらいうち" },
			cost: ["Water"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "バブルこうせん" },
			damage: 40,
			cost: ["Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567527,
				tcgplayer: 602753,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567527,
				tcgplayer: 602753,
			},
		},
	],
	rarity: "Common",
	dexId: [224],
}

export default card
