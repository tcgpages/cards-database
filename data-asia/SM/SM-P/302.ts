import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ハクリュー" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Dragon"],

	description: { ja: "天候を 操ると 信じられ ハクリューの 棲む 湖には お供え物が 絶えない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミニリュウ" },

	attacks: [
		{
			name: { ja: "たつまき" },
			damage: 30,
			cost: ["Water", "Lightning"],
			effect: { ja: "コインを2回投げ、オモテの数ぶん、相手のバトルポケモンについているエネルギーをトラッシュする。すべてウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598379,
				cardmarket: 470069,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [148],
}

export default card
