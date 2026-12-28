import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ホーホー" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "いつも 一本足で 立っている。 脚を 入れ替える 瞬間は 素早くて なかなか 見られない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "よるをつげる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、相手は手札からグッズを出して使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563367,
				tcgplayer: 604021,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563367 },
		},
	],
	rarity: "Common",
	dexId: [163],
}

export default card
