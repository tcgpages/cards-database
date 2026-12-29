import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ホエルコ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "飲み込んだ 海水を 目の 上の 鼻の 穴から 吹きだし アピール。 毎日 １トンの ヨワシを 喰う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なみをのみこむ" },
			damage: 50,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×50ダメージぶん、このポケモンのHPを回復する。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598307,
				cardmarket: 469734,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [320],
}

export default card
