import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ナマズン" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "なわばり いしきが とても つよい。 しゅうい 5キロの はんいで じしんを おこし げきたいする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドジョッチ" },
	level: 41,

	attacks: [
		{
			name: { ja: "いかる" },
			damage: "20×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×20ダメージ。" },
		},
		{
			name: { ja: "マグニチュード" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "おたがいのベンチポケモン全員にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699032,
				tcgplayer: 605839,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699032,
				tcgplayer: 605839,
			},
		},
	],
	rarity: "Rare",
	dexId: [340],
}

export default card
