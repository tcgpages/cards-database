import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "カプ・テテフ" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "無邪気で 残酷な アーカラの 守り神。 花の 芳しい 香りが エネルギーの 源。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコウェーブ" },
			damage: "20×",
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×20ダメージ。" },
		},
		{
			name: { ja: "マジカルスワップ" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の場のポケモンにのっているダメカンを好きなだけ選び、相手の場のポケモンに好きなようにのせ替える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598229,
				cardmarket: 469279,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [786],
}

export default card
