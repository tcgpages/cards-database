import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ユキカブリ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "ゆきやまで くらしている。 めったに であわない にんげんを めずらしがって ちかよってくる。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "こうきしん" },
			cost: [],
			effect: { ja: "相手の手札を見る。" },
		},
		{
			name: { ja: "ゆきがっせん" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699010,
				tcgplayer: 605782,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699010,
				tcgplayer: 605782,
			},
		},
	],
	rarity: "Common",
	dexId: [459],
}

export default card
