import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "カプ・テテフ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 110,
	types: ["Fairy"],

	description: { ja: "無邪気で 残酷な アーカラの 守り神。 花の 芳しい 香りが エネルギーの 源。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコウェーブ" },
			damage: "20×",
			cost: ["Fairy"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×20ダメージ。" },
		},
		{
			name: { ja: "マジカルスワップ" },
			cost: ["Fairy", "Colorless"],
			effect: { ja: "相手の場のポケモンにのっているダメカンを好きなだけ選び、相手の場のポケモンに好きなようにのせ替える。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564973,
				tcgplayer: 599311,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [786],
}

export default card
