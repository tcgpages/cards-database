import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "エネコロロ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "汚い 場所が 大嫌い。 居心地の 良い 場所で いつも 毛並みを 手入れしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "エネコ" },

	attacks: [
		{
			name: { ja: "エネサロン" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、それぞれちがうタイプの基本エネルギーを3枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ねこだまし" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564476,
				tcgplayer: 603155,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564476,
				tcgplayer: 603155,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [301],
}

export default card
