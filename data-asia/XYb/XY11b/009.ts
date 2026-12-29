import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "メラルバ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "火山の ふもとに 生息する。 ５本の ツノから 炎を 出して 襲ってきた 敵を 撃退する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562568,
				tcgplayer: 603290,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562568 },
		},
	],
	rarity: "Common",
	dexId: [636],
}

export default card
