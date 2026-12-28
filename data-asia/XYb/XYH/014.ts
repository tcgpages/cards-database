import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "チラチーノ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "チラチーノの 体は 特別な 油で 覆われており パンチなど 相手の 攻撃を 受け流す。" },
	stage: "Stage1",
	evolveFrom: { ja: "チラーミィ" },

	attacks: [
		{
			name: { ja: "スイープキュア" },
			cost: ["Colorless"],
			effect: { ja: "自分のベンチポケモンを1匹選び、HPを「90」回復する。" },
		},
		{
			name: { ja: "はねとばす" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562895,
				tcgplayer: 605433,
			},
		},
	],
	rarity: "None",
	dexId: [573],
}

export default card
