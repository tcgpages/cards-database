import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "ロズレイド" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ロゼリア" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "エナジーシグナル" },
			effect: {
				ja: "自分の番に、手札の草または超エネルギーをこのポケモンに1枚つけるたび、1回使える。相手のバトルポケモンを、草をつけたならこんらんに、超をつけたならどくにする。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "パワーブロー" },
			damage: "20×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669140,
				tcgplayer: 608697,
			},
		},
	],
	rarity: "None",
	dexId: [407],
}

export default card
