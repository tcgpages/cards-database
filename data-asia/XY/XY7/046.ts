import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "カラマネロ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "催眠術で おびき寄せて 頭の 触手で 絡め取り 消化液を 浴びせて しとめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マーイーカ" },

	attacks: [
		{
			name: { ja: "からまるコントロール" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンをこんらんにする。" },
		},
		{
			name: { ja: "トラッシュテンタクル" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "自分のトラッシュから好きなカードを1枚選び、相手に見せてから、手札に加える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563558,
				tcgplayer: 603949,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563558 },
		},
	],
	rarity: "Common",
	dexId: [687],
}

export default card
