import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ポチエナ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "しつこい せいかくの ポケモン。 めをつけた えものが ヘトヘトに つかれるまで おいかけまわす。" },
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "おいつめる" },
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "おそいかかる" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698507,
				tcgplayer: 606923,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698507,
				tcgplayer: 606923,
			},
		},
	],
	rarity: "Common",
	dexId: [261],
}

export default card
