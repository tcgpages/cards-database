import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ラティアス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Dragon"],

	description: { ja: "テレパシーで 人間と 気持ちを 通わせる。 光を 屈折させる 羽毛で 別の 姿に 変わる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ミストボール" },
			damage: 110,
			cost: ["Fire", "Psychic", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについている炎エネルギーと超エネルギーを、1個ずつトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598333,
				cardmarket: 469839,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [380],
}

export default card
