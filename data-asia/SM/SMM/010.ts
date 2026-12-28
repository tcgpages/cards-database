import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキー&ダークライGX" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 270,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "TAG TEAM-GX",

	attacks: [
		{
			name: { ja: "ブラックランス" },
			damage: 150,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手のベンチにいる「ポケモンGX・EX」1匹にも、60ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "デッドムーンGX" },
			cost: ["Colorless"],
			effect: {
				ja: "次の相手の番、相手は手札からトレーナーズを出して使えない。追加で悪エネルギーが5個ついているなら、相手のバトルポケモンをきぜつさせる。［対戦中、自分はGXワザを1回しか使えない。］",
			},
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564673,
				tcgplayer: 596341,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [197, 491],
}

export default card
