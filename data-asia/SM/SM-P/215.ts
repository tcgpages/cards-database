import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "デデンネ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "尻尾で 発電所や 民家の コンセントから 電気を 吸い取り ヒゲから 電撃を 撃ち出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほっぺすりすり" },
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "すりすりだん" },
			cost: ["Lightning"],
			effect: { ja: "相手のベンチポケモン1匹に、自分の場にいるワザ「ほっぺすりすり」を持つポケモンの数×10ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598292,
				cardmarket: 469634,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [702],
}

export default card
