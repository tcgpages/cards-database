import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ブニャット" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "ほかの ポケモンの すみかにも かまわず はいりこんで じぶんの ねばしょにしてしまう ずうずうしさ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャルマー" },
	level: 44,

	attacks: [
		{
			name: { ja: "えらぶる" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選び、トラッシュ。" },
		},
		{
			name: { ja: "のしかかり" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699436 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699436,
				tcgplayer: 605706,
			},
		},
	],
	rarity: "Rare",
	dexId: [432],
}

export default card
