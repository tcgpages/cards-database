import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ガラガラ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "骨は 大事な 武器である。 ブーメランのように 投げて 獲物に ぶつけ 気絶させる。" },
	stage: "Stage1",
	evolveFrom: { ja: "カラカラ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ようじんぼう" },
			effect: { ja: "このポケモンがいるかぎり、このカードの持ち主とその手札は、相手のポケモンが使うワザの効果を受けない。すでに受けている効果は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ホネブーメラン" },
			damage: "60×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602073,
				cardmarket: 553551,
			},
		},
	],
	rarity: "Promo",
	dexId: [105],
}

export default card
