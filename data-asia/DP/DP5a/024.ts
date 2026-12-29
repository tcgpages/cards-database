import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "シザリガー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "いけに すむ ほかの ポケモンを ハサミで つまみあげ いけの そとへ ほうりだしてしまう あばれんぼう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヘイガニ" },
	level: 32,

	attacks: [
		{
			name: { ja: "はさみとばす" },
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手と相手についているすべてのカードを、相手プレイヤーの手札にもどす。" },
		},
		{
			name: { ja: "きょうかバサミ" },
			damage: "50+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分に「ワザマシン」がついているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698473,
				tcgplayer: 606893,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698473,
				tcgplayer: 606893,
			},
		},
	],
	rarity: "Rare",
	dexId: [342],
}

export default card
