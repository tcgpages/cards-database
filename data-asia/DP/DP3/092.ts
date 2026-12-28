import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ベロリンガ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "ての かわりに しんちょうの 2ばい のびる ベロを つかう。べとべとの だえきが なんでも くっつけるのだ。" },
	stage: "Basic",
	level: 27,

	attacks: [
		{
			name: { ja: "したでなめる" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "ふみつけ" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698875,
				tcgplayer: 605931,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698875,
				tcgplayer: 605931,
			},
		},
	],
	rarity: "Common",
	dexId: [108],
}

export default card
