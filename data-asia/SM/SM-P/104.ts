import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "シロデスナGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "スナバァ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "ぶきみなひかり" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "いのちをすいとる" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "サンドフィアーGX" },
			damage: "60×",
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: {
				ja: "相手の山札を上から13枚見て、その中にあるポケモンを好きなだけトラッシュし、その枚数×60ダメージ。残りのカードは山札にもどして切る。［対戦中、自分はGXワザを1回しか使えない。］",
			},
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598181,
				cardmarket: 468904,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [770],
}

export default card
