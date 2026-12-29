import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "キングラー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "おおきいほうの ハサミの パワーは １まんばりき。しかし おもすぎるため ねらいを つけることが にがてだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "クラブ" },
	level: 33,

	attacks: [
		{
			name: { ja: "クラブハンマー" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "はさみのいちげき" },
			damage: 80,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このワザのダメージで、相手の残りHPがなくなったなら、自分にも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698606,
				tcgplayer: 606846,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698606,
				tcgplayer: 606846,
			},
		},
	],
	rarity: "Rare",
	dexId: [99],
}

export default card
