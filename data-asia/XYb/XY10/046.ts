import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ミノマダム" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "ミノムッチから 進化したとき ミノが 体の 一部に なった。 一生 ミノを 脱ぐことはない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ" },

	attacks: [
		{
			name: { ja: "おかえしアタック" },
			damage: "20×",
			cost: ["Metal"],
			effect: { ja: "このポケモンにのっているダメカンの数×20ダメージ。" },
		},
		{
			name: { ja: "アイアンヘッド" },
			damage: "60+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562988,
				tcgplayer: 602930,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562988 },
		},
	],
	rarity: "Common",
	dexId: [413],
}

export default card
