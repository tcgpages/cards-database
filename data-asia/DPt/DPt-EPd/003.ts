import { Card } from "../../../interfaces"
import Set from "../DPt-EPd"

const card: Card = {
	set: Set,
	name: { ja: "モウカザル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "しっぽの ほのおの いきおいを うまく コントロールして じぶんの とくいな まあいで たたかうのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒコザル" },
	level: 27,

	attacks: [
		{
			name: { ja: "ファイヤーテール" },
			damage: 40,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "にらむ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678487,
				tcgplayer: 609031,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678487,
				tcgplayer: 609031,
			},
		},
	],
	rarity: "None",
	dexId: [391],
}

export default card
