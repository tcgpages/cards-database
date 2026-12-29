import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ヘイガニ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "どんな かんきょうにも てきおうする つよい せいめいりょくの もちぬし。 はさんだ えものは はなさない。" },
	stage: "Basic",
	level: 6,

	attacks: [
		{
			name: { ja: "はたきおとす" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手の手札から、オモテを見ないでカードを1枚選び、トラッシュ。" },
		},
		{
			name: { ja: "はさむ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698472,
				tcgplayer: 606891,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698472,
				tcgplayer: 606891,
			},
		},
	],
	rarity: "Common",
	dexId: [341],
}

export default card
