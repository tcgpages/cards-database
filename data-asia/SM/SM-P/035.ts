import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "キテルグマGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ヌイコグマ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "ベアハッグ" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ダブルインパクト" },
			damage: "100×",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×100ダメージ。" },
		},
		{
			name: { ja: "ビッグスローGX" },
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンと、ついているすべてのカードを、トラッシュする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598112,
				cardmarket: 468544,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [760],
}

export default card
