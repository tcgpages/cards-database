import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "マニューラ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "寒い 場所に 棲み アローラでは ロコンや サンドが 主な 餌。 獲物は 仲間で きちんと 分ける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニューラ" },

	attacks: [
		{
			name: { ja: "こごえるかぜ" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "あくのいましめ" },
			damage: "50×",
			cost: ["Darkness"],
			effect: { ja: "相手の場の特性を持つポケモンの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598242,
				cardmarket: 469349,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [461],
}

export default card
