import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "バルジーナ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "骨を 拾い 集めて 巣作り。 弱った 獲物を 脚で つかみ 骨の 巣まで 軽々と 運ぶ。" },
	stage: "Stage1",
	evolveFrom: { ja: "バルチャイ" },

	attacks: [
		{
			name: { ja: "やみうち" },
			cost: ["Darkness"],
			effect: { ja: "ダメカンがのっている相手のポケモンを1匹選び、50ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "おしおき" },
			damage: "40+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが2進化なら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570027,
				tcgplayer: 600812,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570027,
				tcgplayer: 600812,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [630],
}

export default card
