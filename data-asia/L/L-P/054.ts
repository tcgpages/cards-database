import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキー" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "つきがくれ" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。コインを1回投げオモテなら、このポケモンと、ついているすべてのカードを、手札にもどす。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "エボルブラスト" },
			damage: "50+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分の場の「イーブイから進化するポケモン」の数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608593,
				cardmarket: 566194,
			},
		},
	],
	rarity: "Promo",
	dexId: [197],
}

export default card
