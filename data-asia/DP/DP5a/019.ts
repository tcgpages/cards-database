import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ニョロボン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "きょうじんな きんにくを もつ。 たいへいようを やすむことなく およぎつづけることが できるのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニョロゾ" },
	level: 46,

	attacks: [
		{
			name: { ja: "きあいパンチ" },
			damage: 60,
			cost: ["Fighting"],
			effect: { ja: "前の相手の番に、自分がワザのダメージを受けていたなら、このワザは失敗。" },
		},
		{
			name: { ja: "じごくぐるま" },
			damage: 90,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分にも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698468 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698468,
				tcgplayer: 606922,
			},
		},
	],
	rarity: "Rare",
	dexId: [62],
}

export default card
