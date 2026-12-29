import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ダストダス" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "右腕から 飛びだす 毒液に 注意。 ちょっと かかるだけで 未知の 毒素に 冒される。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤブクロン" },

	attacks: [
		{
			name: { ja: "ゴミなだれ" },
			damage: "20×",
			cost: ["Psychic"],
			effect: { ja: "相手のトラッシュにあるグッズの枚数×20ダメージ。" },
		},
		{
			name: { ja: "アシッドボム" },
			damage: 70,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを、1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598222,
				cardmarket: 469244,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [569],
}

export default card
