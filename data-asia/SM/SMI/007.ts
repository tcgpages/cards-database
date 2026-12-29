import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズGX" },
	illustrator: "PLANETA Otani",
	category: "Pokemon",
	hp: 210,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "うるおいのしずく" },
			effect: { ja: "自分の番に1回使える。自分のバトル場の水ポケモンのHPを「30」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロポンプ" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×30ダメージ追加。" },
		},
		{
			name: { ja: "ヒールシャワーGX" },
			cost: ["Water"],
			effect: { ja: "自分の水ポケモン全員のHPを、すべて回復する。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564847,
				tcgplayer: 596677,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [134],
}

export default card
