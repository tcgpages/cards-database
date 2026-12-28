import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "グランブル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "おもすぎる キバのため いつも くびを かしげている。 ただし かみつきは きょうりょく。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブルー" },

	attacks: [
		{
			name: { ja: "へたれタックル" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "いかりのキバ" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670051,
				tcgplayer: 608293,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670051,
				tcgplayer: 608364,
			},
		},
	],
	rarity: "Rare",
	dexId: [210],
}

export default card
