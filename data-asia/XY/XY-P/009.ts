import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "オンバーン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Dragon"],

	description: { ja: "月明かりすら ない 闇夜を 飛び 油断している 獲物を 襲う。 暗闇の 戦いでは 無敵だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "オンバット" },

	attacks: [
		{
			name: { ja: "きずにかみつく" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
		{
			name: { ja: "ソニックバズーカ" },
			damage: "60+",
			cost: ["Psychic", "Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加し、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601914,
				cardmarket: 552539,
			},
		},
	],
	rarity: "Promo",
	dexId: [715],
}

export default card
