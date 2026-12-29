import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴロンダ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "気性が 荒く ケンカっ早いが 弱いものいじめは 許さない。 葉っぱで 敵の 動きを 読む。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンチャム" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "おやぶんはだ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、このポケモンの最大HPは、自分のベンチポケモン1匹につき「20」大きくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "クレイジーナックル" },
			damage: "80+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このポケモンが特殊状態なら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601964,
				cardmarket: 552994,
			},
		},
	],
	rarity: "Promo",
	dexId: [675],
}

export default card
