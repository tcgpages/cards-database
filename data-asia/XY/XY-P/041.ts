import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ニャオニクス" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "危険が 迫ると 耳を 持ち上げ １０トン トラックを ひねりつぶす サイコパワーを 解放する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャスパー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふしぎなみみ" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをこんらんにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコブラスト" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601946,
				cardmarket: 552904,
			},
		},
	],
	rarity: "Promo",
	dexId: [678],
}

export default card
