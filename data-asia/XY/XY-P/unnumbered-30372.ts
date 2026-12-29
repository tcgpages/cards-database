import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ゲッコウガ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: { ja: "水を 圧縮して 手裏剣を 作り出す。 高速回転させて 飛ばすと 金属も 真っ二つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゲコガシラ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "きりがくれ" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。次の相手の番の終わりまで、このポケモンは、相手のポケモンからワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "シャドーバレット" },
			damage: 60,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "reverse",
			foil: "mirror",
		},
	],
	rarity: "Promo",
	dexId: [658],
}

export default card
