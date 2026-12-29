import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "スカタンク" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "尻尾の 先から ひどい においの 液体を 飛ばして 攻撃する。 飛距離は ５０メートル以上。" },
	stage: "Stage1",
	evolveFrom: { ja: "スカンプー" },

	attacks: [
		{
			name: { ja: "つきとばす" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "アシッドボム" },
			damage: 70,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564351,
				tcgplayer: 603404,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564351,
				tcgplayer: 603404,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [435],
}

export default card
