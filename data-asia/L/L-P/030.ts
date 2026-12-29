import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ヤドキング" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "かまれたとき あたまに しみこんだ どくそに よって ただならない のうりょくに めざめた ヤドン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "おまかせチョイス" },
			effect: {
				ja: "自分の番に1回使える。自分の山札を上から2枚オモテにして、相手にどちらか1枚を選んでもらう。選ばれた1枚を手札に加え、残りの1枚は山札の下にもどす。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ちょうねんりき" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608569,
				cardmarket: 566111,
			},
		},
	],
	rarity: "Promo",
	dexId: [199],
}

export default card
