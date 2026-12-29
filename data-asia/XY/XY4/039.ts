import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ムシャーナ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "おでこから 出ている 煙の 中には 人や ポケモンの 見た 夢が たくさん つまっているのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムンナ" },

	attacks: [
		{
			name: { ja: "おもいでのゆめ" },
			cost: ["Psychic"],
			effect: { ja: "自分のトラッシュから好きなカードを3枚選び、相手に見せてから、山札にもどす。そして山札を切る。" },
		},
		{
			name: { ja: "ゆめみのまい" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれねむりにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563997,
				tcgplayer: 603612,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563997 },
		},
	],
	rarity: "Uncommon",
	dexId: [518],
}

export default card
