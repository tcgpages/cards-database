import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ サンドパンGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "アローラ サンド" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ニードルガード" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを3個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "こおりのいぶき" },
			damage: 120,
			cost: ["Water", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ニードルストームGX" },
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "ダメカンがのっている相手のポケモン全員に、それぞれ100ダメージ。［ベンチは弱点・抵抗力を計算しない。］［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598461,
				cardmarket: 471554,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [28],
}

export default card
