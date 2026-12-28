import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン2" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "わくせい かいはつが できるよう ポリゴンを バージョンアップしたが まだ そらも とべない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポリゴン" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ショートカット" },
			effect: { ja: "自分の場の「ポリゴン」「ポリゴン2」「ポリゴンZ」全員の「にげるエネルギー」は、それぞれ1個ぶんずつ少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "とつげき" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608617,
				cardmarket: 566218,
			},
		},
	],
	rarity: "Promo",
	dexId: [233],
}

export default card
