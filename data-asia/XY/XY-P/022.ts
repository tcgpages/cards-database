import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "オーロット" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "ほかの 木々を 自在に 操る。 森を 荒らす 人間は 死ぬまで 森から 出られないようにするのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ボクレー" },

	attacks: [
		{
			name: { ja: "ぶきみなねんぱ" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ウッドハンマー" },
			damage: 90,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601927,
				cardmarket: 552809,
			},
		},
	],
	rarity: "Promo",
	dexId: [709],
}

export default card
