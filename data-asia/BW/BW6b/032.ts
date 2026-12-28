import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "サンドパン" },
	illustrator: "BERUBURI",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "トゲは 皮膚が 硬くなったもの。 体を 丸めて トゲトゲを 刺すように 相手を 攻撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "サンド" },

	attacks: [
		{
			name: { ja: "すなかけ" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "じしん" },
			damage: 80,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568479,
				tcgplayer: 601626,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568479,
				tcgplayer: 601626,
			},
		},
	],
	rarity: "Common",
	dexId: [28],
}

export default card
