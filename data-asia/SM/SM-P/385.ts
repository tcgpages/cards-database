import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "グレイシア" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "体毛を 凍らせ 鋭い ハリに 変えて 身を 守る。 体温は マイナス６０度まで 下げられるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "ゆきがくれ" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ヒプノブリザード" },
			damage: 90,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。相手のベンチポケモン全員にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598462,
				cardmarket: 471559,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [471],
}

export default card
