import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴンZGX" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 240,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ポリゴン2" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "トラブルシューティング" },
			effect: { ja: "自分の番に1回使える。このポケモンについている特殊エネルギーを、1個トラッシュする。その後、このポケモンのHPを「80」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "いじょうはつねつ" },
			damage: 160,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをやけどにする。" },
		},
		{
			name: { ja: "フェイタルエラーGX" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札にある好きなカードを、10枚までトラッシュする。そして山札を切る。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598394,
				cardmarket: 470144,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [474],
}

export default card
