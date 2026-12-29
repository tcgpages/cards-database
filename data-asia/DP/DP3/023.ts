import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "ちゅうじつな せいかくの ポケモン。 トレーナーの めいれいが あるまでは いっぽも うごかない。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "ほえる" },
			cost: ["Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "ツメをたてる" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698791,
				tcgplayer: 605922,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698791,
				tcgplayer: 605922,
			},
		},
	],
	rarity: "Common",
	dexId: [58],
}

export default card
