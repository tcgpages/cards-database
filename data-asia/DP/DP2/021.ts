import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ブーバー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "かざんの かこうで うまれそだった。 たいようと おなじような ほのおの ゆらめきが ぜんしんを おおう。" },
	stage: "Basic",
	level: 30,

	attacks: [
		{
			name: { ja: "ほのお" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分のエネルギーを1個トラッシュ。" },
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
				cardmarket: 699015,
				tcgplayer: 605781,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699015,
				tcgplayer: 605781,
			},
		},
	],
	rarity: "Common",
	dexId: [126],
}

export default card
