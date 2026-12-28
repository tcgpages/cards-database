import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "スターミー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "からだの ちゅうおうに ある コアとよばれる ぶぶんは みるたびに ちがう いろの ひかりをはなつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトデマン" },

	attacks: [
		{
			name: { ja: "コスモサイクロン" },
			damage: "20×",
			cost: ["Water"],
			effect: { ja: "自分のポケモンについている水エネルギーを好きなだけ選び、選んだエネルギーの数×20ダメージ。選んだエネルギーは山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669934,
				tcgplayer: 608022,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669934,
				tcgplayer: 608093,
			},
		},
	],
	rarity: "Rare",
	dexId: [121],
}

export default card
