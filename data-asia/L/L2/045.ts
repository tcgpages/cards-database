import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "くらい どうくつに すみかを つくり するどい ツメを つかって ほうせきを ほりだしては たべる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひろう" },
			cost: ["Darkness"],
			effect: { ja: "自分のトラッシュのカードを1枚、相手に見せてから、山札の上にもどす。" },
		},
		{
			name: { ja: "ダークハンド" },
			damage: "20+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "自分の手札の枚数が、相手の手札の枚数より多いなら、30ダメージを追加。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669047,
				tcgplayer: 608839,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669047 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669047 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669047 },
		},
	],
	rarity: "Common",
	dexId: [302],
}

export default card
