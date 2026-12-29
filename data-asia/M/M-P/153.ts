import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "ニンフィアex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 270,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "カラフルハーモニー" },
			damage: "50×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分のポケモン全員についている基本エネルギーのタイプの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: { tcgplayer: 735433 },
		},
	],
	regulationMark: "J",
	rarity: "Promo",
	dexId: [700],
}

export default card
