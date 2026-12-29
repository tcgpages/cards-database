import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ゲッコウガ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "忍者のように 神出鬼没。 素早い 動きで 翻弄しつつ 水の 手裏剣で 切り裂く。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゲコガシラ" },

	attacks: [
		{
			name: { ja: "アクアシャワー" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン全員に、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "デュアルカッター" },
			damage: "60×",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cracked-ice",
			thirdParty: {
				tcgplayer: 602113,
				cardmarket: 553753,
			},
		},
	],
	rarity: "Promo",
	dexId: [658],
}

export default card
