import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ウルトラネクロズマ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],

	description: { ja: "圧倒的な 光エネルギーを 吸収し 変化した 姿。 全身から レーザー光を 放つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "シャイニングバースト" },
			damage: "100+",
			cost: ["Psychic", "Psychic", "Metal", "Metal"],
			effect: { ja: "おたがいのサイドの残り枚数の合計が6枚以下なら、このポケモンについているエネルギーをすべてトラッシュし、100ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598313,
				cardmarket: 469764,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [800],
}

export default card
