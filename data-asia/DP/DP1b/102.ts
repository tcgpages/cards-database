import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ニャルマー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "きにいらないと ツメを たてるが たまに のどを ならして あまえる せいかくが いちぶに だいにんきだ。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "あまえる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手が使うワザによるダメージは、「-20」される。" },
		},
		{
			name: { ja: "きどる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699435,
				tcgplayer: 605667,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699435,
				tcgplayer: 605667,
			},
		},
	],
	rarity: "Common",
	dexId: [431],
}

export default card
