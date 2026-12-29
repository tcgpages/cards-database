import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "レジロックex" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ばかぢから" },
			damage: "60+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "のぞむなら、20ダメージを追加してよい。その場合、自分にも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784065,
				tcgplayer: 612532,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784065 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [377],
}

export default card
