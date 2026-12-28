import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオVSTAR" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 270,
	types: ["Fighting"],
	stage: "VSTAR",
	evolveFrom: { ja: "ルカリオV" },

	attacks: [
		{
			name: { ja: "ファイティングナックル" },
			damage: "120+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンV」なら、120ダメージ追加。" },
		},
		{
			name: { ja: "はどうスター" },
			damage: "70×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手の場のポケモンについているエネルギーの数×70ダメージ。［対戦中、自分はVSTARパワーを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 597478,
				cardmarket: 671888,
			},
		},
	],
	regulationMark: "F",
	rarity: "Promo",
	dexId: [448],
}

export default card
