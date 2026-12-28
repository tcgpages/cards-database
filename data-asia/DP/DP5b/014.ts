import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "イノムー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "ながい たいもうで おおわれていて めが みえないが びんかんな はなを つかって まわりの ようすを しる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウリムー" },
	level: 35,

	attacks: [
		{
			name: { ja: "とつげきとっしん" },
			damage: "30+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "のぞむなら、30ダメージを追加してよい。その場合、自分にも30ダメージ。" },
		},
		{
			name: { ja: "こごえるかぜ" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698345,
				tcgplayer: 606991,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698345,
				tcgplayer: 606991,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [221],
}

export default card
