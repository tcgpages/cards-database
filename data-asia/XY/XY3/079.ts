import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ミネズミ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "ほほの 袋に エサを ためこみ 何日も 見張りを 続ける。 尻尾で 仲間に 合図する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あんぜんかくにん" },
			cost: ["Colorless"],
			effect: { ja: "ウラになっている自分のサイドを1枚選び、そのサイドのオモテを見て、もとにもどす。" },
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
				cardmarket: 564134,
				tcgplayer: 603512,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564134 },
		},
	],
	rarity: "Common",
	dexId: [504],
}

export default card
