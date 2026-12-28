import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "シルヴァディGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "タイプ：ヌル" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ジャイロユニット" },
			effect: { ja: "このポケモンがいるかぎり、自分のたねポケモン全員のにげるためのエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ターボドライブ" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュにある基本エネルギーを1枚、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "リベリオンGX" },
			damage: "50×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンの数×50ダメージ。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598199,
				cardmarket: 469009,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [773],
}

export default card
